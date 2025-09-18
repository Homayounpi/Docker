FROM python:3.12-slim

# جلوگیری از گرفتن input در نصب پکیج‌ها
ENV DEBIAN_FRONTEND=noninteractive

# نصب ابزارهای پایه‌ای و پکیج‌های مورد نیاز
RUN apt-get update && apt-get install -y \
    build-essential \
    libpq-dev \
    supervisor \
    && rm -rf /var/lib/apt/lists/*

# دایرکتوری کاری
WORKDIR /code

# نصب وابستگی‌ها
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# کپی کل پروژه
COPY . .

# پورت جنگو
EXPOSE 8000

# فایل کانفیگ Supervisor رو کپی کن
COPY ./supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# اجرای Supervisor (که هم جنگو و هم celery رو مدیریت می‌کنه)
CMD ["supervisord", "-n"]