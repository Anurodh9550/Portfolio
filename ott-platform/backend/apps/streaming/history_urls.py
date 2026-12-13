from django.urls import path
from . import views

urlpatterns = [
    path('', views.WatchHistoryView.as_view(), name='history'),
    path('continue/', views.ContinueWatchingView.as_view(), name='continue-watching'),
]
