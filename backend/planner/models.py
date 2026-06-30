from django.db import models
from django.contrib.auth.models import User

class TripPlan(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='trip_plans', null=True, blank=True)
    destination = models.CharField(max_length=200)
    budget = models.DecimalField(max_digits=10, decimal_places=2)
    days = models.IntegerField()
    interests = models.CharField(max_length=500)
    travellers = models.IntegerField(default=1)
    
    # AI output stored as text/JSON
    generated_itinerary = models.TextField(help_text="JSON serialized itinerary data")
    budget_allocation = models.TextField(help_text="JSON serialized budget breakdowns")
    travel_tips = models.TextField(help_text="JSON serialized travel & photography tips")
    
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        username = self.user.username if self.user else "Anonymous"
        return f"Trip to {self.destination} by {username} ({self.days} days)"
