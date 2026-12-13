from django.core.management.base import BaseCommand
from apps.subscriptions.models import SubscriptionPlan


class Command(BaseCommand):
    help = 'Seed default subscription plans'

    def handle(self, *args, **options):
        plans = [
            {
                'name': 'Basic', 'slug': 'basic', 'price_inr': 149,
                'max_screens': 1, 'max_quality': '720p',
                'features': ['Mobile & Web', '720p HD', '1 Screen'],
            },
            {
                'name': 'Premium', 'slug': 'premium', 'price_inr': 299,
                'max_screens': 2, 'max_quality': '1080p',
                'features': ['All Devices', '1080p Full HD', '2 Screens', 'HDR'],
            },
            {
                'name': 'Family', 'slug': 'family', 'price_inr': 499,
                'max_screens': 4, 'max_quality': '1080p',
                'features': ['4 Screens', '4 Profiles', 'Parental Controls', '1080p Full HD'],
            },
        ]
        for p in plans:
            SubscriptionPlan.objects.update_or_create(slug=p['slug'], defaults=p)
        self.stdout.write(self.style.SUCCESS('Subscription plans seeded'))
