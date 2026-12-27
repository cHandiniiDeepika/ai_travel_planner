from __future__ import annotations

from datetime import date, timedelta
from typing import Any

from app.schemas.schemas import TripPlanRequest


PLACE_LIBRARY = {
    "temples": [
        "Morning darshan at a prominent temple",
        "Explore a historic temple complex",
        "Temple architecture and heritage walk",
        "Visit a neighborhood shrine and its old market",
        "Attend an evening aarti",
        "Discover local temple traditions with a guide",
    ],
    "food": [
        "Local breakfast and street-food trail",
        "Vegetarian cafe stop",
        "Regional tasting session",
        "Visit a traditional market and sample local snacks",
        "Try a family-run restaurant serving regional dishes",
        "Explore a local sweets shop and food street",
    ],
    "heritage": [
        "Historic monument walk",
        "Museum and palace visit",
        "Cultural heritage trail",
        "Explore a historic neighborhood and its architecture",
        "Visit a local museum and craft market",
        "Join a guided history walk",
    ],
    "nature": [
        "Nature walk and scenic viewpoint",
        "Botanical or lakeside stop",
        "Sunset viewpoint experience",
        "Explore a nearby garden or forest trail",
        "Take a relaxed riverside or lakeside walk",
        "Visit a local nature reserve",
    ],
    "adventure": [
        "Adventure activity session",
        "Trekking or offbeat scenic stop",
        "Adventure sports briefing",
        "Try a guided outdoor activity",
        "Explore a scenic trail at a comfortable pace",
        "Visit a nearby adventure viewpoint",
    ],
}

INTEREST_ALIASES = {
    "spiritual": "temples",
    "temple": "temples",
    "cultural": "heritage",
    "culture": "heritage",
    "trekking": "adventure",
    "outdoors": "nature",
}

DESTINATION_STOPS = {
    "tirupati": ["Tirupati", "Tirumala", "Tiruchanur", "Kapila Theertham", "Chandragiri Fort"],
    "andhra pradesh": ["Tirupati", "Tirumala", "Tiruchanur", "Kapila Theertham"],
    "rajasthan": ["Jaipur", "Amber Fort", "City Palace", "Jantar Mantar"],
    "himachal pradesh": ["Manali", "Hadimba Temple", "Solang Valley", "Old Manali"],
    "uttar pradesh": ["Varanasi", "Kashi Vishwanath Temple", "Assi Ghat", "Sarnath"],
    "kerala": ["Kochi", "Alappuzha", "Munnar", "Thekkady"],
    "jaipur": ["Jaipur", "Amber Fort", "City Palace", "Jantar Mantar"],
    "manali": ["Manali", "Hadimba Temple", "Solang Valley", "Old Manali"],
    "varanasi": ["Varanasi", "Kashi Vishwanath Temple", "Assi Ghat", "Sarnath"],
    "goa": ["Panaji", "Old Goa", "Fort Aguada", "Palolem"],
    "kashmir": ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg"],
    "uttarakhand": ["Dehradun", "Rishikesh", "Haridwar", "Nainital"],
    "punjab": ["Amritsar", "Golden Temple", "Jallianwala Bagh", "Wagah-Attari"],
    "maharashtra": ["Mumbai", "Gateway of India", "Ajanta Caves", "Shirdi"],
    "karnataka": ["Bengaluru", "Mysore Palace", "Hampi", "Coorg"],
    "tamil nadu": ["Chennai", "Meenakshi Temple", "Brihadisvara Temple", "Kanyakumari"],
    "arunachal pradesh": ["Itanagar", "Tawang", "Sela Pass", "Namdapha National Park"],
    "assam": ["Guwahati", "Kaziranga National Park", "Majuli", "Kamakhya Temple"],
    "bihar": ["Patna", "Bodh Gaya", "Nalanda", "Vishnupad Temple"],
    "chhattisgarh": ["Raipur", "Bhoramdeo Temple", "Chitrakote Falls", "Sirpur"],
    "gujarat": ["Ahmedabad", "Somnath Temple", "Dwarkadhish Temple", "Rann of Kutch"],
    "haryana": ["Chandigarh", "Kurukshetra", "Jyotisar", "Yadavindra Gardens"],
    "jharkhand": ["Ranchi", "Baidyanath Temple", "Hundru Falls", "Parasnath Hill"],
    "madhya pradesh": ["Bhopal", "Khajuraho Temples", "Sanchi Stupa", "Mahakaleshwar Temple"],
    "manipur": ["Imphal", "Loktak Lake", "Kangla Fort", "Shree Govindajee Temple"],
    "meghalaya": ["Shillong", "Nohkalikai Falls", "Living Root Bridges", "Dawki and the Umngot River"],
    "mizoram": ["Aizawl", "Solomon's Temple", "Vantawng Falls", "Reiek"],
    "nagaland": ["Kohima", "Dzukou Valley", "Kohima War Cemetery", "Kisama Heritage Village"],
    "odisha": ["Bhubaneswar", "Konark Sun Temple", "Jagannath Temple", "Lingaraj Temple"],
    "sikkim": ["Gangtok", "Rumtek Monastery", "Tsomgo Lake", "Nathula Pass"],
    "telangana": ["Hyderabad", "Ramappa Temple", "Charminar", "Yadadri Temple"],
    "tripura": ["Agartala", "Tripura Sundari Temple", "Neermahal", "Ujjayanta Palace"],
    "west bengal": ["Kolkata", "Dakshineswar Kali Temple", "Kalighat Kali Temple", "Victoria Memorial"],
}


def _get_interest_templates(interests: list[str]) -> list[str]:
    templates: list[str] = []
    for interest in interests or ["culture"]:
        normalized_interest = interest.strip().lower()
        normalized_interest = INTEREST_ALIASES.get(normalized_interest, normalized_interest)
        if normalized_interest in PLACE_LIBRARY:
            templates.extend(PLACE_LIBRARY[normalized_interest])
        else:
            label = interest.strip().title()
            templates.extend([
                f"Explore a local {label.lower()} experience",
                f"Join a guided {label.lower()} activity",
                f"Discover a different side of {label.lower()} travel",
            ])
    return templates or PLACE_LIBRARY["heritage"]


def generate_itinerary(request: TripPlanRequest) -> dict[str, Any]:
    days = (request.end_date - request.start_date).days + 1
    interest_templates = _get_interest_templates(request.interests)
    route_stops = DESTINATION_STOPS.get(request.destination.strip().lower(), [request.destination])
    total_budget = float(request.budget or 15000)
    per_day = total_budget / max(days, 1)

    itinerary_days = []
    current_date = request.start_date
    for day_number in range(1, days + 1):
        activity_offset = (day_number - 1) * 3
        activities = [
            interest_templates[(activity_offset + slot) % len(interest_templates)]
            for slot in range(3)
        ]

        stop_index = min(day_number - 1, len(route_stops) - 1)
        current_stop = route_stops[stop_index]
        previous_stop = route_stops[stop_index - 1] if stop_index else None
        route_from = request.start_city if day_number == 1 else (previous_stop or current_stop)
        route_to = current_stop
        if day_number > len(route_stops):
            route_from = route_stops[-1]
            route_to = request.destination

        itinerary_days.append({
            "day": day_number,
            "date": current_date.isoformat(),
            "morning": f"{activities[0]} in {current_stop}",
            "afternoon": f"{activities[1]} around {current_stop}",
            "evening": f"{activities[2]} and dinner near {current_stop}",
            "route": {
                "from": route_from,
                "to": route_to,
                "stops": [route_from, route_to] if route_from != route_to else [route_to],
            },
            "estimated_cost": round(per_day, 2),
            "reasons": [
                f"Matches the user's {', '.join(request.interests or ['travel'])} interests.",
                "Keeps nearby attractions grouped to reduce travel time.",
                "Balances the pace for a comfortable and practical daily flow.",
            ],
        })
        current_date += timedelta(days=1)

    budget_breakdown = {
        "transport": round(total_budget * 0.28, 2),
        "accommodation": round(total_budget * 0.3, 2),
        "food": round(total_budget * 0.18, 2),
        "attraction_fees": round(total_budget * 0.12, 2),
        "local_travel": round(total_budget * 0.08, 2),
        "miscellaneous": round(total_budget * 0.04, 2),
    }

    return {
        "start_city": request.start_city,
        "destination": request.destination,
        "days": itinerary_days,
        "budget_estimate": {
            "estimated_total": round(total_budget, 2),
            "per_person": round(total_budget / max(request.travelers, 1), 2),
            "breakdown": budget_breakdown,
        },
        "notes": [
            "The itinerary is generated with a practical route and estimated spending for an Indian trip.",
            "Live pricing, hotel availability, and exact opening hours should be verified before booking.",
        ],
    }
