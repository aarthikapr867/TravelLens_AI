from django.urls import path
from .views import (
    AdminStatsView, 
    AdminDestinationCreateView, 
    AdminDestinationDetailView, 
    AdminUsersListView, 
    AdminReviewsListView, 
    AdminGalleryListView
)

urlpatterns = [
    path('stats/', AdminStatsView.as_view(), name='admin-stats'),
    path('destinations/', AdminDestinationCreateView.as_view(), name='admin-destination-create'),
    path('destinations/<int:pk>/', AdminDestinationDetailView.as_view(), name='admin-destination-detail'),
    path('users/', AdminUsersListView.as_view(), name='admin-users'),
    path('users/<int:pk>/', AdminUsersListView.as_view(), name='admin-user-delete'),
    path('reviews/', AdminReviewsListView.as_view(), name='admin-reviews'),
    path('gallery/', AdminGalleryListView.as_view(), name='admin-gallery'),
]
