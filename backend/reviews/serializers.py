from rest_framework import serializers
from .models import Review

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    destination_name = serializers.CharField(source='destination.name', read_only=True)

    class Meta:
        model = Review
        fields = ['id', 'user', 'username', 'destination', 'destination_name', 'rating', 'comment', 'created_at']
        read_only_fields = ['id', 'user', 'username', 'destination_name', 'created_at']
