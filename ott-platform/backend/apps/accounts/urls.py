from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.RegisterView.as_view(), name='register'),
    path('login/', views.LoginView.as_view(), name='login'),
    path('otp/send/', views.OTPSendView.as_view(), name='otp-send'),
    path('otp/verify/', views.OTPVerifyView.as_view(), name='otp-verify'),
    path('password/reset/', views.PasswordResetView.as_view(), name='password-reset'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
]
