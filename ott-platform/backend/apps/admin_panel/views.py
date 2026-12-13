from datetime import timedelta
from django.utils import timezone
from django.db.models import Sum, Count
from rest_framework.views import APIView
from rest_framework.response import Response

from apps.accounts.models import User
from apps.accounts.permissions import IsAdmin
from apps.content.models import Movie, Series, Episode, ContentStatus
from apps.subscriptions.models import Subscription, Payment, SubscriptionStatus, PaymentStatus
from apps.streaming.models import WatchHistory


class DashboardView(APIView):
    permission_classes = [IsAdmin]

    def get(self, request):
        today = timezone.now().date()
        week_ago = today - timedelta(days=7)

        total_users = User.objects.count()
        active_subs = Subscription.objects.filter(status=SubscriptionStatus.ACTIVE).count()
        total_revenue = Payment.objects.filter(status=PaymentStatus.SUCCESS).aggregate(
            total=Sum('amount_inr')
        )['total'] or 0
        monthly_revenue = Payment.objects.filter(
            status=PaymentStatus.SUCCESS,
            paid_at__month=today.month,
            paid_at__year=today.year,
        ).aggregate(total=Sum('amount_inr'))['total'] or 0

        most_watched = Movie.objects.filter(status=ContentStatus.PUBLISHED).order_by('-view_count')[:10]
        daily_signups = [
            {'date': str(today - timedelta(days=i)), 'count': User.objects.filter(
                created_at__date=today - timedelta(days=i)
            ).count()}
            for i in range(6, -1, -1)
        ]

        return Response({
            'total_users': total_users,
            'active_subscriptions': active_subs,
            'total_revenue_inr': float(total_revenue),
            'monthly_revenue_inr': float(monthly_revenue),
            'new_signups_today': User.objects.filter(created_at__date=today).count(),
            'most_watched': [
                {'id': str(m.id), 'title': m.title, 'view_count': m.view_count}
                for m in most_watched
            ],
            'daily_signups': daily_signups,
            'total_movies': Movie.objects.count(),
            'total_series': Series.objects.count(),
        })


class UserManagementView(APIView):
    permission_classes = [IsAdmin]

    def get(self, request):
        users = User.objects.select_related('profile').order_by('-created_at')[:100]
        return Response([{
            'id': str(u.id),
            'email': u.email,
            'role': u.role,
            'is_active': u.is_active,
            'full_name': u.profile.full_name if hasattr(u, 'profile') else '',
            'created_at': u.created_at,
        } for u in users])

    def patch(self, request, user_id):
        try:
            user = User.objects.get(pk=user_id)
        except User.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
        if 'is_active' in request.data:
            user.is_active = request.data['is_active']
        if 'role' in request.data:
            user.role = request.data['role']
        user.save()
        return Response({'message': 'Updated'})


class ContentUploadView(APIView):
    permission_classes = [IsAdmin]

    def post(self, request):
        content_type = request.data.get('content_type', 'movie')
        title = request.data.get('title')
        if not title:
            return Response({'error': 'Title required'}, status=400)

        if content_type == 'movie':
            from apps.content.models import Movie
            movie = Movie.objects.create(
                title=title,
                description=request.data.get('description', ''),
                release_year=request.data.get('release_year'),
                duration_minutes=request.data.get('duration_minutes'),
                poster_url=request.data.get('poster_url', ''),
                trailer_url=request.data.get('trailer_url', ''),
                hls_manifest_url=request.data.get('hls_manifest_url', ''),
                status=ContentStatus.PROCESSING,
            )
            return Response({'id': str(movie.id), 'slug': movie.slug}, status=201)

        return Response({'error': 'Unsupported content type'}, status=400)
