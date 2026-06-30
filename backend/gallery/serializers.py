from rest_framework import serializers
from .models import GalleryImage

class GalleryImageSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = GalleryImage
        fields = ['id', 'user', 'username', 'image', 'caption', 'uploaded_at']
        read_only_fields = ['id', 'user', 'username', 'uploaded_at']
