from rest_framework import status, permissions, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from django.db.models import Q
from .models import Destination, SavedPlace
from .serializers import DestinationSerializer, SavedPlaceSerializer

class DestinationListView(generics.ListAPIView):
    serializer_class = DestinationSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = Destination.objects.all()
        search_query = self.request.query_params.get('search', None)
        season_query = self.request.query_params.get('season', None)

        if search_query:
            queryset = queryset.filter(
                Q(name__icontains=search_query) | 
                Q(description__icontains=search_query) |
                Q(history__icontains=search_query) |
                Q(architecture__icontains=search_query)
            )
        
        if season_query and season_query.lower() != 'all':
            # Match seasons like Winter, Summer, Monsoon, Post-monsoon, etc.
            queryset = queryset.filter(best_season__icontains=season_query)
            
        return queryset

class DestinationDetailView(generics.RetrieveAPIView):
    queryset = Destination.objects.all()
    serializer_class = DestinationSerializer
    permission_classes = [permissions.AllowAny]

class SavePlaceToggleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        destination = get_object_or_404(Destination, pk=pk)
        saved_place = SavedPlace.objects.filter(user=request.user, destination=destination)

        if saved_place.exists():
            saved_place.delete()
            return Response({"saved": False, "message": f"Removed {destination.name} from saved places."}, status=status.HTTP_200_OK)
        else:
            SavedPlace.objects.create(user=request.user, destination=destination)
            return Response({"saved": True, "message": f"Saved {destination.name} to your travel list."}, status=status.HTTP_201_CREATED)

class SavedPlacesListView(generics.ListAPIView):
    serializer_class = SavedPlaceSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavedPlace.objects.filter(user=self.request.user).order_by('-saved_at')
