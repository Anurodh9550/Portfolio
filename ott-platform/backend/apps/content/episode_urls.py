from django.urls import path
from . import views

urlpatterns = [
    path('<uuid:pk>/', views.EpisodeDetailView.as_view(), name='episode-detail'),
    path('<uuid:pk>/stream/', views.EpisodeStreamView.as_view(), name='episode-stream'),
]
