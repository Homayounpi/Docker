from django.urls import path
from . import views

app_name = 'orders'
urlpatterns = [
    path('card/',views.CardView.as_view(),name='card'),
    path('Detail/<int:pk>/',views.DetailProductView.as_view(),name='Detail'),
    path('cart/add/<int:product_id>/',views.CartAddView.as_view(),name='cart_add'),
    path('cart/remove/<int:product_id>/', views.CartRemoveView.as_view(), name='cart_remove'),

    path('create/', views.OrderCreateView.as_view(), name='orders_create'),
    path('detail/<int:order_id>/',views.OrderDetailView.as_view(),name='order_detail'),
    path('pay/<int:order_id>/',views.OrderPayView.as_view(),name='Order_Pay'),
    path('verify/',views.OrderVerifyView.as_view(),name='order_verify'),
    path('apply/<int:order_id>/',views.CouponApplyView.as_view(),name='apply_coupon'),
]