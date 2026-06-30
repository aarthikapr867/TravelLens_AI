from django.urls import path
from .views import DestinationListView, DestinationDetailView, SavePlaceToggleView, SavedPlacesListView

urlpatterns = [
    path('', DestinationListView.as_view(), name='destination-list'),
    path('<int:pk>/', DestinationDetailView.as_view(), name='destination-detail'),
    path('<int:pk>/save/', SavePlaceToggleView.as_view(), name='save-toggle'),
    path('saved/', SavedPlacesListView.as_view(), name='saved-list'),
]
