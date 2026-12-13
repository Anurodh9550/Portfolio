from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/auth/', include('apps.accounts.urls')),
    path('api/users/', include('apps.accounts.user_urls')),
    path('api/movies/', include('apps.content.movie_urls')),
    path('api/series/', include('apps.content.series_urls')),
    path('api/episodes/', include('apps.content.episode_urls')),
    path('api/watchlist/', include('apps.streaming.watchlist_urls')),
    path('api/history/', include('apps.streaming.history_urls')),
    path('api/reviews/', include('apps.streaming.review_urls')),
    path('api/subscriptions/', include('apps.subscriptions.urls')),
    path('api/payments/', include('apps.subscriptions.payment_urls')),
    path('api/admin/', include('apps.admin_panel.urls')),
]
