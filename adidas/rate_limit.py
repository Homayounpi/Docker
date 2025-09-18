import time
from django.conf import settings
from django.core.cache import cache
from django.http import JsonResponse
from django.utils.deprecation import MiddlewareMixin

def _client_ip(request):
    if getattr(settings, "USE_X_FORWARDED_FOR", False):
        xff = request.META.get("HTTP_X_FORWARDED_FOR")
        if xff:
            # ممکن است چند IP باشد: client, proxy1, proxy2
            return xff.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR", "") or "0.0.0.0"

def _window_seconds(label: str) -> int:
    if label.endswith("s"):
        return int(label[:-1])
    if label.endswith("m"):
        return int(label[:-1]) * 60
    if label.endswith("h"):
        return int(label[:-1]) * 3600
    return int(label)

class RateLimitMiddleware(MiddlewareMixin):
    def __init__(self, get_response=None):
        super().__init__(get_response)
        self.limits = getattr(settings, "RATE_LIMITS", {"60s": 100})
        self.allowlist = set(getattr(settings, "RATE_LIMIT_ALLOWLIST_IPS", set()))
        self.excluded_paths = set(getattr(settings, "RATE_LIMIT_EXCLUDED_PATHS", set()))

        # پیش‌محاسبهٔ پنجره‌ها
        self.windows = [(lbl, _window_seconds(lbl), max_req) for lbl, max_req in self.limits.items()]

    def process_request(self, request):
        path = request.path
        if path in self.excluded_paths:
            return None

        ip = _client_ip(request)
        if ip in self.allowlist:
            return None

        now = int(time.time())
        over_limit = None
        retry_after = None

        # کلید: rl:<label>:<ip>:<path>:<window_start>
        for label, win_secs, max_req in self.windows:
            window_start = now - (now % win_secs)
            key = f"rl:{label}:{ip}:{path}:{window_start}"

            # مقداردهی اولیه اتمیک
            added = cache.add(key, 1, timeout=win_secs + 1)  # +1 برای اطمینان
            if not added:
                try:
                    current = cache.incr(key)
                except Exception:
                    # در برخی بک‌اندها incr ممکن است نباشد: fallback
                    current = cache.get(key, 0) + 1
                    cache.set(key, current, timeout=win_secs + 1)

                if current > max_req:
                    # محاسبه Retry-After تا پایان پنجره
                    this_window_end = window_start + win_secs
                    retry_after = max(1, this_window_end - now)
                    over_limit = (label, max_req, current)
                    break

        if over_limit:
            label, max_req, current = over_limit
            resp = {
                "detail": "Too Many Requests",
                "limit": label,
                "max_requests": max_req,
                "current": current,
            }
            response = JsonResponse(resp, status=429)
            response["Retry-After"] = str(retry_after)
            return response

        return None