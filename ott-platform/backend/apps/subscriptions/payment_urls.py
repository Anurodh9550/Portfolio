from django.urls import path
from . import views

urlpatterns = [
    path('history/', views.PaymentHistoryView.as_view(), name='payment-history'),
    path('webhook/', views.RazorpayWebhookView.as_view(), name='razorpay-webhook'),
]
