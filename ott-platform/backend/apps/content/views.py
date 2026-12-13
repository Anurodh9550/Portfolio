from django.db.models import Q
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from apps.accounts.permissions import IsSubscriber
from apps.streaming.services import get_signed_stream_url
from .models import Movie, Series, Episode, Category, ContentStatus
from .serializers import (
    MovieListSerializer, MovieDetailSerializer,
    SeriesListSerializer, SeriesDetailSerializer,
    EpisodeDetailSerializer, CategorySerializer,
)


class HomeView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        published = ContentStatus.PUBLISHED
        featured = Movie.objects.filter(status=published, is_featured=True).first()
        return Response({
            'hero': MovieListSerializer(featured).data if featured else None,
            'trending': MovieListSerializer(
                Movie.objects.filter(status=published).order_by('-view_count')[:10], many=True
            ).data,
            'latest': MovieListSerializer(
                Movie.objects.filter(status=published).order_by('-created_at')[:10], many=True
            ).data,
            'popular_series': SeriesListSerializer(
                Series.objects.filter(status=published).order_by('-view_count')[:10], many=True
            ).data,
            'categories': CategorySerializer(Category.objects.all(), many=True).data,
        })


class MovieListView(generics.ListAPIView):
    serializer_class = MovieListSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'view_count', 'rating_avg']
    filterset_fields = ['categories__slug', 'release_year']

    def get_queryset(self):
        return Movie.objects.filter(status=ContentStatus.PUBLISHED)


class MovieDetailView(generics.RetrieveAPIView):
    serializer_class = MovieDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Movie.objects.filter(status=ContentStatus.PUBLISHED)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        Movie.objects.filter(pk=instance.pk).update(view_count=instance.view_count + 1)
        return Response(self.get_serializer(instance).data)


class MovieStreamView(APIView):
    permission_classes = [IsSubscriber]

    def get(self, request, slug):
        try:
            movie = Movie.objects.get(slug=slug, status=ContentStatus.PUBLISHED)
        except Movie.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
        if not movie.hls_manifest_url:
            return Response({'error': 'Stream not available'}, status=404)
        signed_url = get_signed_stream_url(movie.hls_manifest_url)
        return Response({
            'stream_url': signed_url,
            'intro_start': movie.intro_start_seconds,
            'intro_end': movie.intro_end_seconds,
            'duration_minutes': movie.duration_minutes,
        })


class SeriesListView(generics.ListAPIView):
    serializer_class = SeriesListSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [SearchFilter, OrderingFilter]
    search_fields = ['title', 'description']

    def get_queryset(self):
        return Series.objects.filter(status=ContentStatus.PUBLISHED)


class SeriesDetailView(generics.RetrieveAPIView):
    serializer_class = SeriesDetailSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return Series.objects.filter(status=ContentStatus.PUBLISHED)


class EpisodeDetailView(generics.RetrieveAPIView):
    serializer_class = EpisodeDetailSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Episode.objects.filter(season__series__status=ContentStatus.PUBLISHED)


class EpisodeStreamView(APIView):
    permission_classes = [IsSubscriber]

    def get(self, request, pk):
        try:
            episode = Episode.objects.get(
                pk=pk, season__series__status=ContentStatus.PUBLISHED
            )
        except Episode.DoesNotExist:
            return Response({'error': 'Not found'}, status=404)
        if not episode.hls_manifest_url:
            return Response({'error': 'Stream not available'}, status=404)
        signed_url = get_signed_stream_url(episode.hls_manifest_url)
        return Response({
            'stream_url': signed_url,
            'intro_start': episode.intro_start_seconds,
            'intro_end': episode.intro_end_seconds,
            'duration_minutes': episode.duration_minutes,
            'next_episode_id': self._get_next_episode(episode),
        })

    def _get_next_episode(self, episode):
        next_ep = Episode.objects.filter(
            season=episode.season, episode_number=episode.episode_number + 1
        ).first()
        if next_ep:
            return str(next_ep.id)
        next_season = episode.season.series.seasons.filter(
            season_number=episode.season.season_number + 1
        ).first()
        if next_season:
            first_ep = next_season.episodes.first()
            return str(first_ep.id) if first_ep else None
        return None


class SearchView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        q = request.query_params.get('q', '')
        if not q:
            return Response({'movies': [], 'series': []})
        movies = Movie.objects.filter(
            Q(title__icontains=q) | Q(description__icontains=q),
            status=ContentStatus.PUBLISHED,
        )[:20]
        series = Series.objects.filter(
            Q(title__icontains=q) | Q(description__icontains=q),
            status=ContentStatus.PUBLISHED,
        )[:20]
        return Response({
            'movies': MovieListSerializer(movies, many=True).data,
            'series': SeriesListSerializer(series, many=True).data,
        })
