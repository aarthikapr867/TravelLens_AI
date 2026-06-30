import json
import logging
from django.conf import settings
from django.shortcuts import get_object_or_404
from django.http import HttpResponse
from rest_framework import status, permissions, generics
from rest_framework.response import Response
from rest_framework.views import APIView
import google.generativeai as genai
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

from .models import TripPlan
from .serializers import TripPlanSerializer

logger = logging.getLogger(__name__)

class GenerateTripPlanView(APIView):
    permission_classes = [permissions.AllowAny] # Authenticated saves to DB, anonymous can just view

    def post(self, request):
        destination = request.data.get('destination', '').strip()
        budget = request.data.get('budget', 5000)
        days = int(request.data.get('days', 3))
        interests = request.data.get('interests', '').strip()
        travellers = int(request.data.get('travellers', 1))

        if not destination:
            return Response({"error": "Destination is required."}, status=status.HTTP_400_BAD_REQUEST)

        prompt = f"""
        Generate a detailed travel itinerary for {days} days in {destination} with a total budget of {budget} INR for {travellers} traveller(s) interested in: {interests}.
        
        Respond STRICTLY with a valid JSON object. Do NOT wrap it in ```json ... ``` markdown block. Do not include any text before or after the JSON.
        
        The JSON structure MUST match this exact format:
        {{
            "itinerary": [
                {{
                    "day": 1,
                    "theme": "Introduction to heritage and local vibes",
                    "activities": [
                        "Morning: Visit the central monument",
                        "Afternoon: Explore the heritage museum",
                        "Evening: Photography session during sunset at a scenic point"
                    ]
                }}
            ],
            "budget_allocation": {{
                "Accommodation": 2000,
                "Food & Dining": 1000,
                "Transport": 1000,
                "Sightseeing & Tickets": 500,
                "Miscellaneous & Shopping": 500
            }},
            "travel_tips": {{
                "general_tips": [
                    "Dress conservatively while visiting temples.",
                    "Drink bottled water and carry sunscreen."
                ],
                "photography_tips": [
                    "Brihadeeswarar Temple is best photographed during the golden hour (5:30 PM).",
                    "Use a wide-angle lens to capture the architectural details."
                ]
            }}
        }}
        Provide a customized, rich, and contextually accurate description for {destination}. Make sure the activities span all {days} days, and lists specific attractions in {destination}.
        """

        gemini_api_key = getattr(settings, 'GEMINI_API_KEY', '')
        success = False
        result_json = None

        if gemini_api_key:
            try:
                genai.configure(api_key=gemini_api_key)
                model = genai.GenerativeModel("gemini-1.5-flash")
                response = model.generate_content(prompt)
                
                # Parse response text
                text_response = response.text.strip()
                # Clean up any potential markdown wraps
                if text_response.startswith("```"):
                    text_response = text_response.split("```")[1]
                    if text_response.startswith("json"):
                        text_response = text_response[4:]
                
                result_json = json.loads(text_response.strip())
                success = True
            except Exception as e:
                logger.error(f"Gemini API generation failed: {str(e)}")

        if not success:
            # Fallback high-fidelity mock itinerary
            logger.info("Using mock trip plan fallback")
            result_json = self.generate_mock_plan(destination, budget, days, interests, travellers)

        # Prepare records for DB
        itinerary_str = json.dumps(result_json.get("itinerary", []))
        budget_str = json.dumps(result_json.get("budget_allocation", {}))
        tips_str = json.dumps(result_json.get("travel_tips", {}))

        # Save to database if user is logged in
        user = request.user if request.user.is_authenticated else None
        
        trip_plan = TripPlan.objects.create(
            user=user,
            destination=destination,
            budget=budget,
            days=days,
            interests=interests,
            travellers=travellers,
            generated_itinerary=itinerary_str,
            budget_allocation=budget_str,
            travel_tips=tips_str
        )

        serializer = TripPlanSerializer(trip_plan)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def generate_mock_plan(self, destination, budget, days, interests, travellers):
        # High quality static mock planner fallback
        activities_pool = [
            f"Explore the historical core and ancient architecture of {destination}",
            "Participate in a local traditional heritage walking tour",
            "Photography session during the golden hour (sunset views)",
            "Visit the local museum and archaeological archives",
            "Savor authentic regional cuisine at a heritage restaurant",
            "Attend an evening cultural dance or music performance",
            "Browse local handicrafts, textiles, and souvenir shops",
            "Relax at a scenic park or garden with historical monuments"
        ]

        itinerary = []
        for d in range(1, days + 1):
            act_idx = (d - 1) % len(activities_pool)
            next_idx = (d) % len(activities_pool)
            itinerary.append({
                "day": d,
                "theme": f"Discovering {destination}'s Wonders - Day {d}",
                "activities": [
                    f"Morning: {activities_pool[act_idx]}",
                    f"Afternoon: {activities_pool[next_idx]}",
                    f"Evening: Leisure stroll around heritage sites, enjoying traditional food recommendations"
                ]
            })

        alloc_accommodation = int(budget) * 0.40
        alloc_food = int(budget) * 0.25
        alloc_transport = int(budget) * 0.15
        alloc_sightseeing = int(budget) * 0.10
        alloc_misc = int(budget) * 0.10

        return {
            "itinerary": itinerary,
            "budget_allocation": {
                "Accommodation": alloc_accommodation,
                "Food & Dining": alloc_food,
                "Transport": alloc_transport,
                "Sightseeing & Tickets": alloc_sightseeing,
                "Miscellaneous & Shopping": alloc_misc
            },
            "travel_tips": {
                "general_tips": [
                    f"Best time to explore outdoors in {destination} is morning or late afternoon.",
                    "Always hire certified local guides at archaeological sites.",
                    "Keep cash handy as small vendors do not accept card payments."
                ],
                "photography_tips": [
                    "Capture wide perspectives of monumental entry gates during sunrise.",
                    "Look for symmetry in ancient pillar halls and corridors.",
                    "Use soft light filters to reduce harsh daytime shadows."
                ]
            }
        }

class TripPlanHistoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        plans = TripPlan.objects.filter(user=request.user).order_by('-created_at')
        serializer = TripPlanSerializer(plans, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def delete(self, request, pk):
        plan = get_object_or_404(TripPlan, pk=pk, user=request.user)
        plan.delete()
        return Response({"message": "Trip plan deleted successfully."}, status=status.HTTP_200_OK)

class ExportItineraryPDFView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, pk):
        # Allow printing if user is authenticated or owns/is guest
        plan = get_object_or_404(TripPlan, pk=pk)

        response = HttpResponse(content_type='application/pdf')
        response['Content-Disposition'] = f'attachment; filename="TravelLens_Itinerary_{plan.id}.pdf"'

        doc = SimpleDocTemplate(response, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
        story = []
        
        styles = getSampleStyleSheet()
        title_style = ParagraphStyle(
            'TitleStyle',
            parent=styles['Heading1'],
            fontSize=22,
            textColor=colors.HexColor('#1A237E'), # Dark indigo
            spaceAfter=15
        )
        subtitle_style = ParagraphStyle(
            'SubtitleStyle',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor('#5C6BC0'),
            spaceAfter=20
        )
        h2_style = ParagraphStyle(
            'H2Style',
            parent=styles['Heading2'],
            fontSize=16,
            textColor=colors.HexColor('#0D47A1'),
            spaceBefore=15,
            spaceAfter=10
        )
        body_style = ParagraphStyle(
            'BodyStyle',
            parent=styles['BodyText'],
            fontSize=10,
            leading=14,
            spaceAfter=8
        )

        story.append(Paragraph(f"TravelLens AI - Heritage Itinerary", title_style))
        story.append(Paragraph(f"Destination: {plan.destination} | Days: {plan.days} | Travelers: {plan.travellers} | Budget: INR {plan.budget}", subtitle_style))
        story.append(Spacer(1, 10))

        # Add Itinerary Section
        story.append(Paragraph("Daily Itinerary", h2_style))
        itinerary = json.loads(plan.generated_itinerary)
        for day in itinerary:
            day_title = f"Day {day.get('day')}: {day.get('theme')}"
            story.append(Paragraph(day_title, styles['Heading3']))
            for act in day.get('activities', []):
                story.append(Paragraph(f"• {act}", body_style))
            story.append(Spacer(1, 5))

        # Add Budget Section
        story.append(Spacer(1, 10))
        story.append(Paragraph("Budget Allocations", h2_style))
        budget_data = json.loads(plan.budget_allocation)
        
        table_data = [["Expense Category", "Estimated Cost (INR)"]]
        for k, v in budget_data.items():
            table_data.append([k, f"Rs. {v}"])
        
        budget_table = Table(table_data, colWidths=[200, 150])
        budget_table.setStyle(TableStyle([
            ('BACKGROUND', (0,0), (-1,0), colors.HexColor('#E8EAF6')),
            ('TEXTCOLOR', (0,0), (-1,0), colors.HexColor('#1A237E')),
            ('ALIGN', (0,0), (-1,-1), 'LEFT'),
            ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
            ('BOTTOMPADDING', (0,0), (-1,0), 6),
            ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor('#C5CAE9')),
            ('FONTSIZE', (0,0), (-1,-1), 9),
        ]))
        story.append(budget_table)

        # Add Tips Section
        story.append(Spacer(1, 10))
        story.append(Paragraph("Heritage Travel & Photography Tips", h2_style))
        tips = json.loads(plan.travel_tips)
        
        story.append(Paragraph("<b>General Advice:</b>", styles['Normal']))
        for tip in tips.get('general_tips', []):
            story.append(Paragraph(f"• {tip}", body_style))
        
        story.append(Spacer(1, 5))
        story.append(Paragraph("<b>AI Photography Guidance:</b>", styles['Normal']))
        for p_tip in tips.get('photography_tips', []):
            story.append(Paragraph(f"• {p_tip}", body_style))

        doc.build(story)
        return response

class AIChatbotView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        user_message = request.data.get('message', '').strip()
        chat_history = request.data.get('history', [])  # list of objects {"sender": "user"/"bot", "text": "..."}

        if not user_message:
            return Response({"error": "Message is required."}, status=status.HTTP_400_BAD_REQUEST)

        # Build prompt from conversation history
        sys_context = "You are TravelLens AI chatbot, an intelligent heritage tour guide for Tamil Nadu and India. You help tourists design trips, suggest places, explain history, architecture, and give photography advice. Keep answers helpful, concise, and structured. "
        prompt_parts = [sys_context]
        
        for msg in chat_history[-6:]:  # Limit history to context length
            role = "User" if msg.get('sender') == 'user' else "Model"
            prompt_parts.append(f"{role}: {msg.get('text')}")
        
        prompt_parts.append(f"User: {user_message}")
        prompt_parts.append("Model:")
        full_prompt = "\n".join(prompt_parts)

        gemini_api_key = getattr(settings, 'GEMINI_API_KEY', '')
        success = False
        bot_reply = ""

        if gemini_api_key:
            try:
                genai.configure(api_key=gemini_api_key)
                model = genai.GenerativeModel("gemini-1.5-flash")
                response = model.generate_content(full_prompt)
                bot_reply = response.text.strip()
                success = True
            except Exception as e:
                logger.error(f"Chatbot Gemini API request failed: {str(e)}")

        if not success:
            bot_reply = self.generate_mock_reply(user_message)

        return Response({"reply": bot_reply}, status=status.HTTP_200_OK)

    def generate_mock_reply(self, message):
        msg_lower = message.lower()
        if "brihadeeswarar" in msg_lower or "thanjavur" in msg_lower:
            return "The Brihadeeswarar Temple (Peruvudaiyar Kovil) in Thanjavur is a stunning UNESCO World Heritage site built by Rajaraja Chola I in 1010 AD. Its vimana (temple tower) stands at 216 feet, making it one of the tallest in the world. The temple is made entirely of granite, and the Kumbam (dome) at the top is carved out of a single granite stone weighing about 80 tons! For photography, capture it during the golden hour (5:30 PM onwards) from the inner courtyard."
        elif "meenakshi" in msg_lower or "madurai" in msg_lower:
            return "Meenakshi Amman Temple in Madurai is famous for its 14 majestic gopurams (gateway towers), decorated with thousands of colorful stone figures of gods and mythical creatures. Built primarily in the 14th-17th centuries under Nayak rule, it houses the Hall of 1000 Pillars, where each pillar is carved with lifelike sculptures. The temple looks breathtaking at night when illuminated."
        elif "plan" in msg_lower or "trip" in msg_lower or "suggest" in msg_lower:
            return "I can definitely help you plan! Try using our interactive 'AI Trip Planner' from the navigation bar. You just need to input your destination, budget, travel days, and interest. I will write a customized day-by-day itinerary, budget allocation, and photography spots for you."
        else:
            return "TravelLens AI Guide here! I can tell you about Tamil Nadu's rich Dravidian heritage. Ask me about Mahabalipuram Shore Temple, Madurai Meenakshi, Thanjavur Brihadeeswarar, or general travel/photography tips!"
