from django import forms
from .models import User
from django.core.exceptions import ValidationError
from django.contrib.auth.forms import ReadOnlyPasswordHashField
import re


class UserCreationForm(forms.ModelForm):
    password1 = forms.CharField(label='password', widget=forms.PasswordInput)
    password2 = forms.CharField(label='confirm password', widget=forms.PasswordInput)

    class Meta:
        model = User
        fields = ('email', 'phone_number', 'full_name','addres')

    def clean_password2(self):
        cd = self.cleaned_data
        if cd['password2'] and cd['password1'] and cd['password2'] != cd['password1']:
            raise ValidationError('passwords do not match')
        return cd['password2']

    def save(self, commit=True):
        user = super().save(commit=False)
        user.set_password(self.cleaned_data['password2'])
        if commit:
            user.save()
        return user


class UserChangeForm(forms.ModelForm):

    password = ReadOnlyPasswordHashField(help_text='you change password using <a href="../password/">this form</a>.')

    class Meta:
        model = User
        fields = ('email', 'phone_number', 'full_name', 'password', 'last_login','addres')


class UserRegisterForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ('email', 'phone_number', 'full_name', 'password', 'addres')
        widgets = {'full_name': forms.TextInput(attrs={'id': 'id_full_name', 'maxlength': '100','class': 'form-input',
                   'placeholder': 'نام کامل'}),'email': forms.EmailInput(attrs={'id': 'id_email', 'maxlength': '255',
                    'class': 'form-input', 'placeholder': 'example@mail.com'}),'phone_number': forms.TextInput(attrs={'id': 'id_phone_number',
                    'maxlength': '11','class': 'form-input', 'placeholder': '09xxxxxxxxx'}),
                   'password': forms.PasswordInput(attrs={'id': 'id_password', 'class': 'form-input','placeholder': 'رمز عبور'}),
                   'addres': forms.TextInput(attrs={'id': 'id_addres', 'class': 'form-input','placeholder': 'آدرس (اختیاری)'}),}
    def clean_phone_number(self):
        phone = self.cleaned_data.get('phone_number')
        if not re.match(r'^09\d{9}$', phone):
            raise ValidationError('شماره موبایل باید ۱۱ رقم و با 09 شروع شود')
        return phone
    def clean_full_name(self):
        name = self.cleaned_data.get('full_name')
        if len(name) > 100:
            raise ValidationError('نام نباید بیشتر از ۱۰۰ حرف باشد')
        return name
    def clean_email(self):
        email = self.cleaned_data.get('email')
        if len(email) > 255:
            raise ValidationError('ایمیل نباید بیشتر از ۲۵۵ حرف باشد')
        return email
    def clean_password(self):
        password = self.cleaned_data.get('password')
        if len(password) < 6:
            raise ValidationError("رمز عبور باید حداقل ۶ کاراکتر باشد.")
        if not re.search(r'[A-Za-z]', password):
            raise ValidationError("رمز عبور باید شامل حروف انگلیسی باشد.")
        if not re.search(r'\d', password):
            raise ValidationError("رمز عبور باید شامل عدد باشد.")
        return password


class CodeVerificationForm(forms.Form):
    code = forms.CharField(max_length=6,required=True,label='کد تأیید',
                           widget=forms.TextInput(attrs={'placeholder': 'مثلاً 123456','pattern': '[0-9]+',
                                                         'title': 'فقط عدد وارد کنید','inputmode': 'numeric'}))
    def clean_code(self):
        code = self.cleaned_data['code']
        if not code.isdigit():
            raise forms.ValidationError("فقط عدد وارد کنید.")
        return code


class LoginForm(forms.Form):
    phone_number = forms.CharField(label='شماره تلفن',widget=forms.TextInput(attrs={'class': 'form-control','placeholder': 'مثلاً 09123456789'}))
    password = forms.CharField(label='رمز عبور',widget=forms.PasswordInput(attrs={'class': 'form-control','placeholder': 'رمز عبور'}))


class PhoneNumberForm(forms.Form):
    phone_number = forms.CharField(label='شماره تلفن', max_length=11, min_length=11, required=True,
                                   widget=forms.TextInput(
                                       attrs={'class': 'form-control', 'placeholder': 'مثلاً 09123456789',
                                              'id': 'phone_number',
                                              'inputmode': 'numeric','pattern': '[0-9]*'})    )

    def clean_phone_number(self):
        phone = self.cleaned_data['phone_number']

        if not phone.isdigit():
            raise forms.ValidationError("فقط عدد وارد کنید.")
        if not phone.startswith('09'):
            raise forms.ValidationError("شماره باید با 09 شروع شود.")
        return phone
class VerificationCodeForm(forms.Form):
    code = forms.IntegerField(required=True,label="Verification Code",
                              widget=forms.NumberInput(attrs={'placeholder': 'Enter the code','class': 'form-control',}))


class PasswordResetForm(forms.Form):
    password = forms.CharField(widget=forms.PasswordInput,label="رمز عبور",help_text="رمز باید حداقل ۶ کاراکتر و شامل عدد و حروف انگلیسی باشد.")
    confirm_password = forms.CharField(widget=forms.PasswordInput,label="تکرار رمز عبور")
    def clean_password(self):
        password = self.cleaned_data.get('password')
        if len(password) < 6:
            raise forms.ValidationError("رمز عبور باید حداقل ۶ کاراکتر باشد.")
        if not re.search(r'[A-Za-z]', password):
            raise forms.ValidationError("رمز عبور باید شامل حروف انگلیسی باشد.")
        if not re.search(r'\d', password):
            raise forms.ValidationError("رمز عبور باید شامل عدد باشد.")
        return password
    def clean(self):
        cleaned_data = super().clean()
        password = cleaned_data.get("password")
        confirm_password = cleaned_data.get("confirm_password")
        if password and confirm_password and password != confirm_password:
            self.add_error('confirm_password', "رمز عبور و تکرار آن یکسان نیستند.")