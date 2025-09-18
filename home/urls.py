from django.urls import path
from . import views

app_name = 'home'
urlpatterns = [
    path('category/<slug:category_slug>/', views.HomeView.as_view(), name='category'),
    path('', views.HomeView.as_view(), name='home'),


]