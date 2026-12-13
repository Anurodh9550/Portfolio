import uuid
from django.db import models
from django.utils.text import slugify


class ContentStatus(models.TextChoices):
    DRAFT = 'draft', 'Draft'
    PROCESSING = 'processing', 'Processing'
    PUBLISHED = 'published', 'Published'
    ARCHIVED = 'archived', 'Archived'


class Category(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    icon_url = models.URLField(max_length=500, blank=True)

    class Meta:
        db_table = 'categories'
        verbose_name_plural = 'categories'

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Language(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=50)
    code = models.CharField(max_length=10, unique=True)

    class Meta:
        db_table = 'languages'

    def __str__(self):
        return self.name


class Movie(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True)
    description = models.TextField(blank=True)
    release_year = models.IntegerField(null=True, blank=True)
    duration_minutes = models.IntegerField(null=True, blank=True)
    poster_url = models.URLField(max_length=500, blank=True)
    thumbnail_url = models.URLField(max_length=500, blank=True)
    trailer_url = models.URLField(max_length=500, blank=True)
    hls_manifest_url = models.URLField(max_length=500, blank=True)
    intro_start_seconds = models.IntegerField(default=0)
    intro_end_seconds = models.IntegerField(default=0)
    rating_avg = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    view_count = models.BigIntegerField(default=0)
    is_featured = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=ContentStatus.choices, default=ContentStatus.DRAFT)
    categories = models.ManyToManyField(Category, blank=True, related_name='movies')
    languages = models.ManyToManyField(Language, blank=True, related_name='movies')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'movies'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Series(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True)
    description = models.TextField(blank=True)
    poster_url = models.URLField(max_length=500, blank=True)
    thumbnail_url = models.URLField(max_length=500, blank=True)
    trailer_url = models.URLField(max_length=500, blank=True)
    rating_avg = models.DecimalField(max_digits=3, decimal_places=2, default=0)
    view_count = models.BigIntegerField(default=0)
    is_featured = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=ContentStatus.choices, default=ContentStatus.DRAFT)
    categories = models.ManyToManyField(Category, blank=True, related_name='series')
    languages = models.ManyToManyField(Language, blank=True, related_name='series')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'series'
        verbose_name_plural = 'series'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class Season(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    series = models.ForeignKey(Series, on_delete=models.CASCADE, related_name='seasons')
    season_number = models.IntegerField()
    title = models.CharField(max_length=255, blank=True)
    poster_url = models.URLField(max_length=500, blank=True)

    class Meta:
        db_table = 'seasons'
        unique_together = ['series', 'season_number']
        ordering = ['season_number']

    def __str__(self):
        return f'{self.series.title} S{self.season_number}'


class Episode(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    season = models.ForeignKey(Season, on_delete=models.CASCADE, related_name='episodes')
    episode_number = models.IntegerField()
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    duration_minutes = models.IntegerField(null=True, blank=True)
    thumbnail_url = models.URLField(max_length=500, blank=True)
    hls_manifest_url = models.URLField(max_length=500, blank=True)
    intro_start_seconds = models.IntegerField(default=0)
    intro_end_seconds = models.IntegerField(default=0)
    view_count = models.BigIntegerField(default=0)

    class Meta:
        db_table = 'episodes'
        unique_together = ['season', 'episode_number']
        ordering = ['episode_number']

    def __str__(self):
        return f'{self.season} E{self.episode_number}: {self.title}'

    @property
    def series(self):
        return self.season.series
