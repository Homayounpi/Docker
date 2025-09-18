from django.shortcuts import render,redirect
from django.views import View
from django.shortcuts import get_object_or_404
from products.models import Product
from .cart import Cart
from django.contrib.auth.mixins import LoginRequiredMixin
from .models import Order,OrderItem,Coupon
import requests
import json
from django.http import HttpResponse
from .forms import CouponApplyForm
import datetime
from django.contrib import messages

class CardView(View):
    def get(self,requrst):
        cart = Cart(requrst)
        return render(requrst,'orders/card.html',{'cart':cart})

class DetailProductView(View):
    def get(self,request,pk):
        prod =get_object_or_404(Product,pk=pk)
        return render(request,'orders/Detail.html',{'product':prod})




class CartAddView(View):
    def get(self,request,product_id):
        cart = Cart(request)
        product = get_object_or_404(Product,id=product_id)

        cart.add(product)
        return redirect('orders:card')

class CartRemoveView(View):
    def get(self,request,product_id):
        cart = Cart(request)
        product = get_object_or_404(Product,pk=product_id)
        cart.remove(product)
        return redirect('orders:card')


class OrderDetailView(LoginRequiredMixin,View):
    form_class = CouponApplyForm
    def get(self,request,order_id):
        order = get_object_or_404(Order,id=order_id)
        return render(request,'orders/order.html',{'order':order,'form':self.form_class})


class OrderCreateView(LoginRequiredMixin,View):
    def get(self,request):
        cart = Cart(request)
        order = Order.objects.create(user=request.user)
        for item in cart:
            OrderItem.objects.create(order=order,product=item['product'],price=item['price'])
        cart.clear()
        return redirect('orders:order_detail',order.id)

MERCHANT = '26d526d1-0597-46bc-9263-8e29d70c7860'
ZP_API_REQUEST = "https://api.zarinpal.com/pg/v4/payment/request.json"
ZP_API_VERIFY = "https://api.zarinpal.com/pg/v4/payment/verify.json"
ZP_API_STARTPAY = "https://www.zarinpal.com/pg/StartPay/{authority}"
description = "توضیحات مربوط به تراکنش را در این قسمت وارد کنید"
CallbackURL = 'http://127.0.0.1:8000/orders/verify/'

class OrderPayView(LoginRequiredMixin,View):
    def get(self,request,order_id):
        order = get_object_or_404(Order,id=order_id)
        self.session['order_pay'] = {
            'order_id':order_id.id,
        }
        req_data = {
            'merchant_id': MERCHANT,
            'amount': order.get_total_price(),
            'callback_url': CallbackURL,
            'metadata': {'mobile': request.user.phone_number}
        }
        req_header = {"accept": "application/json",
                      "content-type": "application/json"}
        req = requests.post(url=ZP_API_REQUEST, data=json.dumps(
            req_data), headers=req_header)
        authority = req.json()['data']['authority']

        if len(req.json()['errors']) == 0:
            return redirect(ZP_API_STARTPAY.format(authority=authority))
        else:
            e_code = req.json()['errors']['code']
            e_message = req.json()['errors']['message']
            return HttpResponse(f"Error code: {e_code}, Error Message: {e_message}")

class OrderVerifyView(LoginRequiredMixin,View):
    def get(self,request):
        order_id = requests.session['order_pay']['order_id']
        order = get_object_or_404(Order,id=order_id)
        t_status = request.GET.get('Status')
        t_authority = request.GET['Authority']
        if request.GET.get('Status') == 'OK':
            req_header = {"accept": "application/json",
                          "content-type": "application/json'"}
            req_data = {
                "merchant_id": MERCHANT,
                "amount": order.get_total_price(),
                "authority": t_authority
            }
            req = requests.post(url=ZP_API_VERIFY, data=json.dumps(req_data), headers=req_header)
            if len(req.json()['errors']) == 0:
                t_status = req.json()['data']['code']
                if t_status == 100:
                    order.paid = True
                    order.save()
                    return HttpResponse('Transaction success.\nRefID: ' + str(req.json()['data']['ref_id']))
                elif t_status == 101:
                    return HttpResponse('Transaction submitted : ' + str(req.json()['data']['message']))

                else:
                    return HttpResponse('Transaction failed.\nStatus: ' + str(req.json()['data']['message']))
            else:

                e_code = req.json()['errors']['code']
                e_message = req.json()['errors']['message']
                return HttpResponse(f"Error code: {e_code}, Error Message: {e_message}")
        else:
            return HttpResponse('Transaction failed or canceled by user')

class CouponApplyView(LoginRequiredMixin,View):
    from_class = CouponApplyForm
    def post(self,request,order_id):
        now = datetime.datetime.now()
        form = self.from_class(request.POST)
        if form.is_valid():
            code = form.cleaned_data['code']

            try:
                coupon = Coupon.objects.get(code__exact=code,valid_from__lte=now,valid_to__gte=now,active=True)
            except Coupon.DoesNotExist:
                messages.error(request,'this coupon does not exists','danger')
                return redirect('orders:order_detail',order_id)
            order = Order.objects.get(id=order_id)
            order.discount = coupon.discount
            order.save()
            return redirect('orders:order_detail',order_id)