from django.urls import path
from . import views

urlpatterns = [
    path('', views.WatchlistView.as_view(), name='watchlist'),
    path('<str:content_type>/<uuid:content_id>/', views.WatchlistRemoveView.as_view(), name='watchlist-remove'),
]
