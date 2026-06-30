from rest_framework import status, permissions, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import Review
from .serializers import ReviewSerializer
from heritage.models import Destination

class DestinationReviewsView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, destination_id):
        # Anyone can view reviews for a destination
        reviews = Review.objects.filter(destination_id=destination_id).order_by('-created_at')
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request, destination_id):
        # Must be logged in to post reviews
        if not request.user.is_authenticated:
            return Response({"detail": "Authentication credentials were not provided."}, status=status.HTTP_401_UNAUTHORIZED)
            
        destination = get_object_or_404(Destination, pk=destination_id)
        
        rating = request.data.get('rating')
        comment = request.data.get('comment', '').strip()

        if not rating or int(rating) not in range(1, 6):
            return Response({"error": "Rating must be between 1 and 5."}, status=status.HTTP_400_BAD_REQUEST)
        if not comment:
            return Response({"error": "Review comment cannot be empty."}, status=status.HTTP_400_BAD_REQUEST)

        # Check if user already reviewed this destination
        existing_review = Review.objects.filter(user=request.user, destination=destination)
        if existing_review.exists():
            # Update the existing review
            review = existing_review.first()
            review.rating = int(rating)
            review.comment = comment
            review.save()
            serializer = ReviewSerializer(review)
            return Response(serializer.data, status=status.HTTP_200_OK)
        
        review = Review.objects.create(
            user=request.user,
            destination=destination,
            rating=int(rating),
            comment=comment
        )
        serializer = ReviewSerializer(review)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class UserReviewsView(generics.ListAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Review.objects.filter(user=self.request.user).order_by('-created_at')

class ReviewDeleteView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, pk):
        review = get_object_or_404(Review, pk=pk)
        
        # User owns it or is admin/staff
        if review.user != request.user and not request.user.is_staff:
            return Response({"error": "You do not have permission to delete this review."}, status=status.HTTP_403_FORBIDDEN)
            
        review.delete()
        return Response({"message": "Review deleted successfully."}, status=status.HTTP_200_OK)

class ReviewListView(generics.ListCreateAPIView):
    queryset = Review.objects.all().order_by('-created_at')
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
