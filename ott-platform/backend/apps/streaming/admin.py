from django.contrib import admin
from .models import Watchlist, WatchHistory, Review

admin.site.register(Watchlist)
admin.site.register(WatchHistory)
admin.site.register(Review)
