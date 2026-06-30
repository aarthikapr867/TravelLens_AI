from django.urls import path
from .views import GenerateTripPlanView, TripPlanHistoryView, ExportItineraryPDFView, AIChatbotView

urlpatterns = [
    path('generate/', GenerateTripPlanView.as_view(), name='generate-plan'),
    path('history/', TripPlanHistoryView.as_view(), name='plan-history'),
    path('history/<int:pk>/', TripPlanHistoryView.as_view(), name='plan-delete'),
    path('<int:pk>/pdf/', ExportItineraryPDFView.as_view(), name='plan-pdf'),
    path('chat/', AIChatbotView.as_view(), name='ai-chat'),
]
