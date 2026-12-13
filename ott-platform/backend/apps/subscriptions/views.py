from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import UserRole
from .models import SubscriptionPlan, Subscription, Payment, SubscriptionStatus, PaymentStatus
from .serializers import SubscriptionPlanSerializer, SubscriptionSerializer, PaymentSerializer
from .services import get_razorpay_client, verify_webhook_signature, activate_subscription


class PlanListView(generics.ListAPIView):
    queryset = SubscriptionPlan.objects.filter(is_active=True)
    serializer_class = SubscriptionPlanSerializer
    permission_classes = [permissions.AllowAny]


class MySubscriptionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        sub = Subscription.objects.filter(
            user=request.user, status=SubscriptionStatus.ACTIVE
        ).select_related('plan').first()
        if not sub:
            return Response({'subscription': None})
        return Response({'subscription': SubscriptionSerializer(sub).data})

    def patch(self, request):
        sub = Subscription.objects.filter(
            user=request.user, status=SubscriptionStatus.ACTIVE
        ).first()
        if not sub:
            return Response({'error': 'No active subscription'}, status=404)
        auto_renew = request.data.get('auto_renew')
        if auto_renew is not None:
            sub.auto_renew = bool(auto_renew)
            if not sub.auto_renew:
                sub.status = SubscriptionStatus.CANCELLED
            sub.save()
        return Response(SubscriptionSerializer(sub).data)


class CreateSubscriptionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        plan_slug = request.data.get('plan_slug')
        try:
            plan = SubscriptionPlan.objects.get(slug=plan_slug, is_active=True)
        except SubscriptionPlan.DoesNotExist:
            return Response({'error': 'Plan not found'}, status=404)

        client = get_razorpay_client()
        amount_paise = int(plan.price_inr * 100)

        order = client.order.create({
            'amount': amount_paise,
            'currency': 'INR',
            'payment_capture': 1,
            'notes': {'user_id': str(request.user.id), 'plan_slug': plan.slug},
        })

        payment = Payment.objects.create(
            user=request.user,
            razorpay_order_id=order['id'],
            amount_inr=plan.price_inr,
            status=PaymentStatus.PENDING,
        )

        return Response({
            'order_id': order['id'],
            'amount': amount_paise,
            'currency': 'INR',
            'key_id': client.auth[0] if hasattr(client, 'auth') else '',
            'payment_id': str(payment.id),
            'plan': SubscriptionPlanSerializer(plan).data,
        })


class VerifyPaymentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        razorpay_payment_id = request.data.get('razorpay_payment_id')
        razorpay_order_id = request.data.get('razorpay_order_id')
        razorpay_signature = request.data.get('razorpay_signature')
        plan_slug = request.data.get('plan_slug')

        client = get_razorpay_client()
        try:
            client.utility.verify_payment_signature({
                'razorpay_order_id': razorpay_order_id,
                'razorpay_payment_id': razorpay_payment_id,
                'razorpay_signature': razorpay_signature,
            })
        except Exception:
            return Response({'error': 'Invalid payment signature'}, status=400)

        plan = SubscriptionPlan.objects.get(slug=plan_slug)
        sub = activate_subscription(request.user, plan)

        payment = Payment.objects.filter(razorpay_order_id=razorpay_order_id).first()
        if payment:
            payment.razorpay_payment_id = razorpay_payment_id
            payment.status = PaymentStatus.SUCCESS
            payment.subscription = sub
            payment.paid_at = timezone.now()
            payment.invoice_url = f'/api/payments/{payment.id}/invoice/'
            payment.save()

        return Response({
            'message': 'Payment successful',
            'subscription': SubscriptionSerializer(sub).data,
        })


class PaymentHistoryView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Payment.objects.filter(user=self.request.user)


class RazorpayWebhookView(APIView):
    permission_classes = [permissions.AllowAny]
    authentication_classes = []

    def post(self, request):
        signature = request.headers.get('X-Razorpay-Signature', '')
        if not verify_webhook_signature(request.body, signature):
            return Response({'error': 'Invalid signature'}, status=400)

        event = request.data.get('event')
        payload = request.data.get('payload', {})

        if event == 'payment.captured':
            payment_entity = payload.get('payment', {}).get('entity', {})
            order_id = payment_entity.get('order_id')
            payment_id = payment_entity.get('id')
            Payment.objects.filter(razorpay_order_id=order_id).update(
                razorpay_payment_id=payment_id,
                status=PaymentStatus.SUCCESS,
                paid_at=timezone.now(),
            )

        return Response({'status': 'ok'})
