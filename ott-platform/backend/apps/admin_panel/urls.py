from django.urls import path
from . import views

urlpatterns = [
    path('dashboard/', views.DashboardView.as_view(), name='admin-dashboard'),
    path('users/', views.UserManagementView.as_view(), name='admin-users'),
    path('users/<uuid:user_id>/', views.UserManagementView.as_view(), name='admin-user-update'),
    path('content/upload/', views.ContentUploadView.as_view(), name='admin-content-upload'),
]
