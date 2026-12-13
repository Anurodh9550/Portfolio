from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Avg

from apps.content.models import Movie, Series
from .models import Watchlist, WatchHistory, Review
from .serializers import WatchlistSerializer, WatchHistorySerializer, ReviewSerializer


class WatchlistView(generics.ListCreateAPIView):
    serializer_class = WatchlistSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Watchlist.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class WatchlistRemoveView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, content_type, content_id):
        deleted, _ = Watchlist.objects.filter(
            user=request.user, content_type=content_type, content_id=content_id
        ).delete()
        if deleted:
            return Response(status=status.HTTP_204_NO_CONTENT)
        return Response({'error': 'Not found'}, status=404)


class WatchHistoryView(generics.ListCreateAPIView):
    serializer_class = WatchHistorySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return WatchHistory.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        obj, created = WatchHistory.objects.update_or_create(
            user=request.user,
            content_type=data.get('content_type'),
            content_id=data.get('content_id'),
            defaults={
                'progress_seconds': data.get('progress_seconds', 0),
                'duration_seconds': data.get('duration_seconds', 0),
                'completed': data.get('completed', False),
            },
        )
        return Response(WatchHistorySerializer(obj).data, status=201 if created else 200)


class ContinueWatchingView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        items = WatchHistory.objects.filter(
            user=request.user, completed=False, progress_seconds__gt=0
        )[:10]
        return Response(WatchHistorySerializer(items, many=True).data)


class ReviewListCreateView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        content_type = self.request.query_params.get('content_type')
        content_id = self.request.query_params.get('content_id')
        qs = Review.objects.all()
        if content_type and content_id:
            qs = qs.filter(content_type=content_type, content_id=content_id)
        return qs

    def perform_create(self, serializer):
        review = serializer.save(user=self.request.user)
        self._update_rating(review)

    def _update_rating(self, review):
        avg = Review.objects.filter(
            content_type=review.content_type, content_id=review.content_id
        ).aggregate(Avg('rating'))['rating__avg'] or 0
        if review.content_type == 'movie':
            Movie.objects.filter(pk=review.content_id).update(rating_avg=round(avg, 2))
        elif review.content_type == 'series':
            Series.objects.filter(pk=review.content_id).update(rating_avg=round(avg, 2))
