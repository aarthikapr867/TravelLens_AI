from django.urls import path
from .views import DestinationReviewsView, UserReviewsView, ReviewDeleteView, ReviewListView

urlpatterns = [
    path('', ReviewListView.as_view(), name='review-list'),
    path('destination/<int:destination_id>/', DestinationReviewsView.as_view(), name='destination-reviews'),
    path('user/', UserReviewsView.as_view(), name='user-reviews'),
    path('<int:pk>/', ReviewDeleteView.as_view(), name='review-delete'),
]
