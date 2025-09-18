from django.shortcuts import render, redirect
from django.views import View
from django.contrib import messages
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.mixins import LoginRequiredMixin
from .forms import UserRegisterForm,CodeVerificationForm,LoginForm,PhoneNumberForm,VerificationCodeForm,PasswordResetForm
import random
from utils import send_Otp_code
from .models import OtpCode,User
from django.shortcuts import get_object_or_404
from django.utils import timezone
import secrets
from django.urls import reverse


class UserRegister(View):
    form_class = UserRegisterForm
    template_name = 'accounts/register.html'
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)

    def get(self, request):
        form = self.form_class
        return render(request, self.template_name, {'form': form})
    def post(self,request):
        form = self.form_class(request.POST)
        if form.is_valid():
            user = OtpCode.objects.filter(phone_number=form.cleaned_data['phone_number']).exists()
            if user:
                return redirect('accounts:Code_confirmation',phone_number=form.cleaned_data['phone_number'])
            random_code = random.randint(1000,9999)
            send_Otp_code(form.cleaned_data['phone_number'],random_code)
            OtpCode.objects.create(phone_number=form.cleaned_data['phone_number'],code=random_code)
            request.session['user_registration_info'] = {
                'phone_number':form.cleaned_data['phone_number'],
                'email': form.cleaned_data['email'],
                'full_name': form.cleaned_data['full_name'],
                'password': form.cleaned_data['password'],
                'addres': form.cleaned_data['addres'],
            }
            messages.success(request,'we sent you a code', 'success')
            return redirect('accounts:verify_code')
        messages.info(request, 'اطلاعات به درستی وارد کنید', 'info')
        return render(request, self.template_name, {'form': form})

class UserRegisterVerifyCodeView(View):
    form_class = CodeVerificationForm
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)

    def get(self,request):
        return render(request,'accounts/verify.html',{'form':self.form_class})

    def post(self,request):
        user_session = request.session['user_registration_info']
        code_instance = OtpCode.objects.filter(phone_number=user_session['phone_number']).order_by('-created').first()
        if not code_instance:
            messages.info(request, 'اطلاعات به درستی وارد کنید', 'info')
            return redirect('home:home')
        form = self.form_class(request.POST)
        if form.is_valid():
            cd = form.cleaned_data
            now = timezone.now()
            now2 = code_instance.created + timezone.timedelta(minutes=2)
            us = User.objects.filter(phone_number=user_session['phone_number']).exists()
            if us:
                messages.info(request,'این کاربر قبلا وجود دارد','info')
                return redirect('home:home')
            if cd['code']==str(code_instance.code) and now < now2:
                User.objects.create_user(email=user_session['email'],phone_number=user_session['phone_number'],
                                         full_name=user_session['full_name'],password=user_session['password'],
                                         addres=user_session['addres'])
                code_instance.delete()
                messages.success(request, 'you registered', 'success')
                return redirect('home:home')
            else:
                messages.error(request,'this code is wrong','danger')
                return redirect('accounts:verify_code')
        messages.info(request,'اطلاعات به درستی وارد کنید','info')
        return render(request,'accounts/verify.html',{'form':form})



class UserLoginView(View):
    form_class = LoginForm
    template_name = 'accounts/login.html'
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)
    def get(self,request):
        return render(request,self.template_name,{'form':self.form_class})
    def post(self,request):
        form = self.form_class(request.POST)
        if form.is_valid():
            cd = form.cleaned_data
            user = authenticate(request, phone_number=cd['phone_number'], password=cd['password'])
            if user is not None:
                login(request, user)
                messages.success(request, 'you logged in successfully', 'success')
                return redirect('home:home')

        messages.error(request, 'phone or password is wrong', 'warning')
        return render(request, self.template_name, {'form': form})



class Password_forgetfulness_View(View):
    template_name = 'accounts/Password_Forget.html'
    form = PhoneNumberForm
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)
    def get(self,request):
        return render(request, self.template_name, {'form': self.form})

    def post(self,request):
        form = self.form(request.POST)
        if form.is_valid():
            cd = form.cleaned_data
            return redirect('accounts:Code_confirmation',phone_number=cd['phone_number'])
        return render(request, self.template_name, {'form': form})



class Code_confirmation_View(View):
    form = VerificationCodeForm
    template_name = 'accounts/Code_confirmation.html'
    now = timezone.now()
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)
    def get(self,request,phone_number):
        user = User.objects.filter(phone_number=phone_number).exists()
        if user:

            random_code = random.randint(1000, 9999)
            send_Otp_code(phone_number, random_code)
            OtpCode.objects.create(phone_number=phone_number, code=random_code)
            return render(request,self.template_name,{'form':self.form})
        return render(request,self.template_name,{'form':self.form})

    def post(self,request,phone_number):
        form = self.form(request.POST)
        user = User.objects.filter(phone_number=phone_number).exists()

        if form.is_valid():
            if user:
                cd = form.cleaned_data
                x = OtpCode.objects.filter(phone_number=phone_number,code=cd['code']).exists()
                if not x:
                    messages.info(request,'اطلاعات به درستی وارد کنید','info')
                    return redirect('accounts:Code_confirmation',phone_number=phone_number)
                code_instance = get_object_or_404(OtpCode,phone_number=phone_number,code=cd['code'])

                now2 = code_instance.created + timezone.timedelta(minutes=2)
                if code_instance and self.now < now2:
                    token = secrets.token_urlsafe(32)
                    code_instance.token=token
                    code_instance.save()
                    url = reverse('accounts:New_Password') + f'?token={token}'
                    return redirect(url)
        messages.error(request,'اطلاعات به درستی وارد کنید','error')
        return render(request, self.template_name, {'form': form})

class New_Password(View):
    tempalte_name = 'accounts/input_new_pass.html'
    form = PasswordResetForm
    def dispatch(self, request, *args, **kwargs):
        if request.user.is_authenticated:
            return redirect('home:home')
        return super().dispatch(request, *args, **kwargs)
    def get(self,request):
        return render(request,self.tempalte_name,{'form':self.form})
    def post(self,request):
        form = self.form(request.POST)
        if form.is_valid():
            cd = form.cleaned_data
            token = request.GET.get('token')
            code = get_object_or_404(OtpCode,token=token)
            now = timezone.now()
            now2 = code.created + timezone.timedelta(minutes=2)
            if now2 > now:
                us = get_object_or_404(User,phone_number=code.phone_number)
                us.set_password(cd['confirm_password'])
                us.save()
                OtpCode.objects.filter(phone_number=code.phone_number).delete()
                messages.success(request,'رمز عبور با موفقیت تغییر یافت','success')
                return redirect("home:home")
            messages.error(request,'لطفا زیر 2دقیقه کد وارد کنید','error')
            return redirect('accounts:Password_forget')
        messages.info(request,'اطلاعات به درستی وارد کنید','info')
        return render(request, self.tempalte_name, {'form': form})

class UserLogoutView(LoginRequiredMixin,View):
    def get(self, request):
        logout(request)
        messages.success(request,'you log out sodid ','success')
        return redirect('home:home')

