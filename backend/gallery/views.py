import os
from rest_framework import status, permissions, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import GalleryImage
from .serializers import GalleryImageSerializer

class GalleryImageListView(generics.ListAPIView):
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.AllowAny] # Anyone can browse the memory lane

    def get_queryset(self):
        queryset = GalleryImage.objects.all().order_by('-uploaded_at')
        filter_me = self.request.query_params.get('user', None)
        
        if filter_me == 'me' and self.request.user.is_authenticated:
            queryset = queryset.filter(user=self.request.user)
            
        return queryset

class GalleryImageUploadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        caption = request.data.get('caption', '')
        image_file = request.FILES.get('image')

        if not image_file:
            return Response({"error": "No image file provided."}, status=status.HTTP_400_BAD_REQUEST)

        # Validate file size (e.g. limit to 5MB)
        if image_file.size > 5 * 1024 * 1024:
            return Response({"error": "Image file is too large. Limit to 5MB."}, status=status.HTTP_400_BAD_REQUEST)

        # Validate file extension
        ext = os.path.splitext(image_file.name)[1].lower()
        if ext not in ['.jpg', '.jpeg', '.png', '.webp']:
            return Response({"error": "Unsupported file format. Please upload JPG, PNG or WEBP."}, status=status.HTTP_400_BAD_REQUEST)

        gallery_img = GalleryImage.objects.create(
            user=request.user,
            image=image_file,
            caption=caption
        )
        
        serializer = GalleryImageSerializer(gallery_img)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class GalleryImageDeleteView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def delete(self, request, pk):
        image = get_object_or_404(GalleryImage, pk=pk, user=request.user)
        # Delete from disk
        if image.image:
            if os.path.exists(image.image.path):
                os.remove(image.image.path)
        # Delete from DB
        image.delete()
        return Response({"message": "Photo deleted successfully."}, status=status.HTTP_200_OK)
