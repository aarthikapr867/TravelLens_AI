from django.urls import path
from .views import GalleryImageListView, GalleryImageUploadView, GalleryImageDeleteView

urlpatterns = [
    path('', GalleryImageListView.as_view(), name='gallery-list'),
    path('upload/', GalleryImageUploadView.as_view(), name='gallery-upload'),
    path('<int:pk>/', GalleryImageDeleteView.as_view(), name='gallery-delete'),
]
