import uuid
from django.db import models
from django.conf import settings


class Watchlist(models.Model):
    CONTENT_TYPES = [('movie', 'Movie'), ('series', 'Series')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='watchlist')
    content_type = models.CharField(max_length=10, choices=CONTENT_TYPES)
    content_id = models.UUIDField()
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'watchlists'
        unique_together = ['user', 'content_type', 'content_id']
        ordering = ['-added_at']


class WatchHistory(models.Model):
    CONTENT_TYPES = [('movie', 'Movie'), ('episode', 'Episode')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='watch_history')
    content_type = models.CharField(max_length=10, choices=CONTENT_TYPES)
    content_id = models.UUIDField()
    progress_seconds = models.IntegerField(default=0)
    duration_seconds = models.IntegerField(default=0)
    completed = models.BooleanField(default=False)
    last_watched_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'watch_history'
        unique_together = ['user', 'content_type', 'content_id']
        ordering = ['-last_watched_at']


class Review(models.Model):
    CONTENT_TYPES = [('movie', 'Movie'), ('series', 'Series')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reviews')
    content_type = models.CharField(max_length=10, choices=CONTENT_TYPES)
    content_id = models.UUIDField()
    rating = models.IntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'reviews'
        unique_together = ['user', 'content_type', 'content_id']
        ordering = ['-created_at']
