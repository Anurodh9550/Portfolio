import hmac
import hashlib
from datetime import timedelta
from django.conf import settings
from django.utils import timezone
import razorpay

from apps.accounts.models import UserRole


def get_razorpay_client():
    return razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))


def verify_webhook_signature(body: bytes, signature: str) -> bool:
    secret = settings.RAZORPAY_WEBHOOK_SECRET
    if not secret:
        return False
    expected = hmac.new(secret.encode(), body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)


def activate_subscription(user, plan, razorpay_sub_id=None):
    from .models import Subscription, SubscriptionStatus

    Subscription.objects.filter(user=user, status=SubscriptionStatus.ACTIVE).update(
        status=SubscriptionStatus.CANCELLED
    )
    now = timezone.now()
    sub = Subscription.objects.create(
        user=user,
        plan=plan,
        razorpay_subscription_id=razorpay_sub_id or '',
        status=SubscriptionStatus.ACTIVE,
        started_at=now,
        expires_at=now + timedelta(days=30),
        auto_renew=True,
    )
    user.role = UserRole.SUBSCRIBER
    user.save(update_fields=['role'])
    return sub
