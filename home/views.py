from django.shortcuts import render
from django.views import View
from products.models import Product,Category
from django.views.generic import ListView
from django.utils import timezone
from django.shortcuts import get_object_or_404

# class HomeView(View):
#     def get(self,request):
#         return render(request,'home/login/index.html')

class HomeView(ListView):
    model = Product
    template_name = 'home/home.html'
    context_object_name = 'products'
    paginate_by = 4  # تعداد محصول در هر صفحه

    def get_queryset(self):
        queryset = Product.objects.prefetch_related('images').order_by('-created')
        category_slug = self.kwargs.get('category_slug')  # از url می‌گیریم
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        return queryset

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['categories'] = Category.objects.all()  # همه دسته‌بندی‌ها
        context['selected_category'] = self.kwargs.get('category_slug')
        return context



