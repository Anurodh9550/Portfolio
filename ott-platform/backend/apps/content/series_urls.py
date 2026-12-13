from django.urls import path
from . import views

urlpatterns = [
    path('', views.SeriesListView.as_view(), name='series-list'),
    path('<slug:slug>/', views.SeriesDetailView.as_view(), name='series-detail'),
]
