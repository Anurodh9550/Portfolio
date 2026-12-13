from django.urls import path
from . import views

urlpatterns = [
    path('plans/', views.PlanListView.as_view(), name='plans'),
    path('me/', views.MySubscriptionView.as_view(), name='my-subscription'),
    path('create/', views.CreateSubscriptionView.as_view(), name='create-subscription'),
    path('verify/', views.VerifyPaymentView.as_view(), name='verify-payment'),
]
