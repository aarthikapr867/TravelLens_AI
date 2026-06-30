from rest_framework import status, permissions, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404
from heritage.models import Destination
from reviews.models import Review
from gallery.models import GalleryImage
from heritage.serializers import DestinationSerializer
from reviews.serializers import ReviewSerializer
from gallery.serializers import GalleryImageSerializer
from users.serializers import UserSerializer

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_staff

class AdminStatsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        stats = {
            "total_users": User.objects.count(),
            "total_destinations": Destination.objects.count(),
            "total_reviews": Review.objects.count(),
            "total_photos": GalleryImage.objects.count(),
        }
        return Response(stats, status=status.HTTP_200_OK)

class AdminDestinationCreateView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request):
        serializer = DestinationSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminDestinationDetailView(APIView):
    permission_classes = [IsAdminUser]

    def put(self, request, pk):
        destination = get_object_or_404(Destination, pk=pk)
        serializer = DestinationSerializer(destination, data=request.data, partial=True, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        destination = get_object_or_404(Destination, pk=pk)
        destination.delete()
        return Response({"message": "Destination deleted successfully."}, status=status.HTTP_200_OK)

class AdminUsersListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        users = User.objects.all().order_by('-date_joined')
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        if user.is_superuser:
            return Response({"error": "Cannot delete superusers."}, status=status.HTTP_400_BAD_REQUEST)
        user.delete()
        return Response({"message": "User account deleted successfully."}, status=status.HTTP_200_OK)

class AdminReviewsListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        reviews = Review.objects.all().order_by('-created_at')
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class AdminGalleryListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        images = GalleryImage.objects.all().order_by('-uploaded_at')
        serializer = GalleryImageSerializer(images, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
