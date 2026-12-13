from rest_framework import serializers
from .models import Category, Language, Movie, Series, Season, Episode


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'icon_url']


class LanguageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Language
        fields = ['id', 'name', 'code']


class MovieListSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)

    class Meta:
        model = Movie
        fields = [
            'id', 'title', 'slug', 'poster_url', 'thumbnail_url',
            'release_year', 'duration_minutes', 'rating_avg', 'is_featured', 'categories',
        ]


class MovieDetailSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    languages = LanguageSerializer(many=True, read_only=True)

    class Meta:
        model = Movie
        fields = [
            'id', 'title', 'slug', 'description', 'release_year', 'duration_minutes',
            'poster_url', 'thumbnail_url', 'trailer_url', 'rating_avg', 'view_count',
            'intro_start_seconds', 'intro_end_seconds', 'categories', 'languages', 'created_at',
        ]


class EpisodeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Episode
        fields = [
            'id', 'episode_number', 'title', 'description',
            'duration_minutes', 'thumbnail_url', 'view_count',
        ]


class SeasonSerializer(serializers.ModelSerializer):
    episodes = EpisodeSerializer(many=True, read_only=True)

    class Meta:
        model = Season
        fields = ['id', 'season_number', 'title', 'poster_url', 'episodes']


class SeriesListSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)

    class Meta:
        model = Series
        fields = [
            'id', 'title', 'slug', 'poster_url', 'thumbnail_url',
            'rating_avg', 'is_featured', 'categories',
        ]


class SeriesDetailSerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    languages = LanguageSerializer(many=True, read_only=True)
    seasons = SeasonSerializer(many=True, read_only=True)

    class Meta:
        model = Series
        fields = [
            'id', 'title', 'slug', 'description', 'poster_url', 'thumbnail_url',
            'trailer_url', 'rating_avg', 'view_count', 'categories', 'languages', 'seasons',
        ]


class EpisodeDetailSerializer(serializers.ModelSerializer):
    series_title = serializers.CharField(source='season.series.title', read_only=True)
    season_number = serializers.IntegerField(source='season.season_number', read_only=True)

    class Meta:
        model = Episode
        fields = [
            'id', 'episode_number', 'title', 'description', 'duration_minutes',
            'thumbnail_url', 'intro_start_seconds', 'intro_end_seconds',
            'series_title', 'season_number', 'view_count',
        ]
