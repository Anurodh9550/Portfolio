import random
from datetime import timedelta
from django.utils import timezone
from django.contrib.auth import get_user_model
from rest_framework import status, generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView

from .models import Profile, OTPCode, Notification, UserRole
from .serializers import (
    RegisterSerializer, UserSerializer, ProfileUpdateSerializer,
    OTPSendSerializer, OTPVerifySerializer,
    PasswordResetSerializer, PasswordResetConfirmSerializer,
    NotificationSerializer,
)

User = get_user_model()


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'access': str(refresh.access_token),
        'refresh': str(refresh),
    }


class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        tokens = get_tokens_for_user(user)
        Notification.objects.create(
            user=user, title='Welcome!', message='Welcome to StreamVault!', type='welcome'
        )
        return Response({
            'user': UserSerializer(user).data,
            'tokens': tokens,
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        if not email or not password:
            return Response({'error': 'Email and password required'}, status=400)
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'Invalid credentials'}, status=401)
        if not user.is_active:
            return Response({'error': 'Account suspended'}, status=403)
        if not user.check_password(password):
            return Response({'error': 'Invalid credentials'}, status=401)
        return Response({
            'user': UserSerializer(user).data,
            'tokens': get_tokens_for_user(user),
        })


class OTPSendView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = OTPSendSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        phone = serializer.validated_data['phone']
        code = str(random.randint(100000, 999999))
        OTPCode.objects.filter(phone=phone).delete()
        OTPCode.objects.create(
            phone=phone,
            code=code,
            expires_at=timezone.now() + timedelta(minutes=5),
        )
        # In production: send via SMS gateway
        return Response({'message': 'OTP sent', 'debug_otp': code if request.data.get('debug') else None})


class OTPVerifyView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = OTPVerifySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        phone = serializer.validated_data['phone']
        code = serializer.validated_data['code']
        try:
            otp = OTPCode.objects.get(phone=phone, code=code)
        except OTPCode.DoesNotExist:
            return Response({'error': 'Invalid OTP'}, status=400)
        if otp.expires_at < timezone.now():
            return Response({'error': 'OTP expired'}, status=400)
        if otp.attempts >= 3:
            return Response({'error': 'Too many attempts'}, status=400)
        user, created = User.objects.get_or_create(
            phone=phone,
            defaults={'email': f'{phone}@streamvault.local', 'role': UserRole.REGISTERED}
        )
        if created:
            Profile.objects.create(user=user, full_name='')
        otp.delete()
        return Response({
            'user': UserSerializer(user).data,
            'tokens': get_tokens_for_user(user),
        })


class PasswordResetView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = PasswordResetSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response({'message': 'If account exists, reset link sent'})


class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileUpdateSerializer

    def get_object(self):
        profile, _ = Profile.objects.get_or_create(user=self.request.user)
        return profile

    def retrieve(self, request, *args, **kwargs):
        profile, _ = Profile.objects.get_or_create(user=request.user)
        return Response({
            'user': UserSerializer(request.user).data,
            'profile': ProfileUpdateSerializer(profile).data,
        })


class NotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


class MarkNotificationReadView(APIView):
    def patch(self, request, pk):
        try:
            notif = Notification.objects.get(pk=pk, user=request.user)
            notif.is_read = True
            notif.save()
            return Response(NotificationSerializer(notif).data)
        except Notification.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
