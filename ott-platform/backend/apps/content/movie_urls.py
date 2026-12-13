from django.urls import path
from . import views

urlpatterns = [
    path('', views.MovieListView.as_view(), name='movie-list'),
    path('home/', views.HomeView.as_view(), name='home'),
    path('search/', views.SearchView.as_view(), name='search'),
    path('<slug:slug>/', views.MovieDetailView.as_view(), name='movie-detail'),
    path('<slug:slug>/stream/', views.MovieStreamView.as_view(), name='movie-stream'),
]
