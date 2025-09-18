from django.contrib import admin
from .models import Product,ProductImage,Category


# مدیریت دسته‌بندی محصولات
# ----------------------------
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['id', 'title']  # نمایش ستون‌ها در لیست
    search_fields = ['title']       # قابلیت جستجو


class ProductImageInline(admin.TabularInline):  # یا admin.StackedInline
    model = ProductImage
    extra = 1  # تعداد فرم خالی برای افزودن عکس
    readonly_fields = ['preview']  # پیش‌نمایش عکس
    fields = ['image', 'preview']  # نمایش فقط این فیلدها

    def preview(self, obj):
        if obj.image:
            return f'<img src="{obj.image.url}" style="max-height:100px;"/>'
        return "-"
    preview.allow_tags = True
    preview.short_description = "پیش‌نمایش"

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'price', 'category']  # ستون‌های جدول محصول

    list_filter = ('category','created')
    search_fields = ('name','description')
    ordering = ('-created',)
    list_per_page = 30
    inlines = [ProductImageInline]       # نمایش عکس‌ها در فرم محصول


