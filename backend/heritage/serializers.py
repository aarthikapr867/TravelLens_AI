from rest_framework import serializers
from .models import Destination, SavedPlace

class DestinationSerializer(serializers.ModelSerializer):
    is_saved = serializers.SerializerMethodField()
    average_rating = serializers.SerializerMethodField()

    class Meta:
        model = Destination
        fields = [
            'id', 'name', 'description', 'history', 'architecture', 
            'entry_fee', 'timings', 'best_season', 'latitude', 'longitude', 
            'image_url', 'image', 'nearby_attractions', 'photography_tips',
            'is_saved', 'average_rating'
        ]

    def get_is_saved(self, obj):
        request = self.context.get('request')
        if request and request.user and request.user.is_authenticated:
            return SavedPlace.objects.filter(user=request.user, destination=obj).exists()
        return False

    def get_average_rating(self, obj):
        # We can dynamically get reviews average rating or return a default (e.g. 4.5) if no reviews exist
        if hasattr(obj, 'reviews') and obj.reviews.exists():
            ratings = [r.rating for r in obj.reviews.all()]
            return round(sum(ratings) / len(ratings), 1)
        return 4.5  # default/base rating for heritage locations

class SavedPlaceSerializer(serializers.ModelSerializer):
    destination_details = DestinationSerializer(source='destination', read_only=True)

    class Meta:
        model = SavedPlace
        fields = ['id', 'destination', 'destination_details', 'saved_at']
        read_only_fields = ['id', 'saved_at']
