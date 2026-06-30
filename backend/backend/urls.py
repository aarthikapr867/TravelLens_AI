from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/auth/', include('users.urls')), # Alias route
    path('api/heritage/', include('heritage.urls')),
    path('api/heritage/destinations/', include('heritage.urls')), # Alias route
    path('api/planner/', include('planner.urls')),
    path('api/gallery/', include('gallery.urls')),
    path('api/reviews/', include('reviews.urls')),
    path('api/adminpanel/', include('adminpanel.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

