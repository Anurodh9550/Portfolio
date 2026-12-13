from django.contrib import admin
from .models import Category, Language, Movie, Series, Season, Episode

admin.site.register(Category)
admin.site.register(Language)
admin.site.register(Movie)
admin.site.register(Series)
admin.site.register(Season)
admin.site.register(Episode)
