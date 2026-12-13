from rest_framework import serializers
from .models import Watchlist, WatchHistory, Review


class WatchlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Watchlist
        fields = ['id', 'content_type', 'content_id', 'added_at']
        read_only_fields = ['id', 'added_at']


class WatchHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = WatchHistory
        fields = [
            'id', 'content_type', 'content_id', 'progress_seconds',
            'duration_seconds', 'completed', 'last_watched_at',
        ]
        read_only_fields = ['id', 'last_watched_at']


class ReviewSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'content_type', 'content_id', 'rating', 'comment', 'user_email', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_rating(self, value):
        if not 1 <= value <= 5:
            raise serializers.ValidationError('Rating must be between 1 and 5')
        return value
