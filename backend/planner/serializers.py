import json
from rest_framework import serializers
from .models import TripPlan

class TripPlanSerializer(serializers.ModelSerializer):
    itinerary = serializers.SerializerMethodField()
    budget_details = serializers.SerializerMethodField()
    tips = serializers.SerializerMethodField()

    class Meta:
        model = TripPlan
        fields = [
            'id', 'user', 'destination', 'budget', 'days', 'interests', 
            'travellers', 'itinerary', 'budget_details', 'tips', 'created_at'
        ]
        read_only_fields = ['id', 'user', 'created_at']

    def get_itinerary(self, obj):
        try:
            return json.loads(obj.generated_itinerary)
        except Exception:
            return []

    def get_budget_details(self, obj):
        try:
            return json.loads(obj.budget_allocation)
        except Exception:
            return {}

    def get_tips(self, obj):
        try:
            return json.loads(obj.travel_tips)
        except Exception:
            return {}
