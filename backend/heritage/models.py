from django.db import models
from django.contrib.auth.models import User

class Destination(models.Model):
    name = models.CharField(max_length=150, unique=True)
    description = models.TextField()
    history = models.TextField()
    architecture = models.TextField()
    entry_fee = models.DecimalField(max_digits=6, decimal_places=2, default=0.0)
    timings = models.CharField(max_length=150)
    best_season = models.CharField(max_length=100)
    latitude = models.FloatField()
    longitude = models.FloatField()
    image_url = models.CharField(max_length=500, blank=True, null=True)
    image = models.ImageField(upload_to='destinations/', blank=True, null=True)
    nearby_attractions = models.TextField(help_text="Comma separated attractions")
    photography_tips = models.TextField(help_text="Photography tips and guide details")

    def __str__(self):
        return self.name

class SavedPlace(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='saved_places')
    destination = models.ForeignKey(Destination, on_delete=models.CASCADE, related_name='saved_by_users')
    saved_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'destination')

    def __str__(self):
        return f"{self.user.username} saved {self.destination.name}"
