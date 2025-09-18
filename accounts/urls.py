from django.urls import path
from . import views

app_name = 'accounts'
urlpatterns = [
    path('register/', views.UserRegister.as_view(), name='user_register'),
    path('verify/', views.UserRegisterVerifyCodeView.as_view(), name='verify_code'),
    path('login/', views.UserLoginView.as_view(), name='user_login'),
    path('logout/', views.UserLogoutView.as_view(),name='user_logout'),

    path('PasswordForget/', views.Password_forgetfulness_View.as_view(), name='Password_forget'),
    path('Code_confirmation/<str:phone_number>/', views.Code_confirmation_View.as_view(), name='Code_confirmation'),
    path('New_Password/', views.New_Password.as_view(), name='New_Password'),

]