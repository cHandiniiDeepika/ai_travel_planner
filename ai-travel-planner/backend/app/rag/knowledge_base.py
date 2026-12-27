from __future__ import annotations

from typing import Any

KNOWLEDGE_BASE = [
    {
        "destination": "Tirupati",
        "state": "Andhra Pradesh",
        "category": "Spiritual",
        "tags": ["temple", "family", "food", "pilgrimage"],
        "summary": "Tirupati is one of India’s most visited spiritual destinations, with temple access, local vegetarian food, and family-friendly pilgrimage planning.",
        "source": "Official tourism and temple information",
        "estimated_cost": 6000,
    },
    {
        "destination": "Kerala",
        "state": "Kerala",
        "category": "Nature",
        "tags": ["beach", "nature", "food", "family"],
        "summary": "Kerala combines backwaters, hill stations, beaches, Ayurvedic experiences, and strong food culture suited to relaxed travel.",
        "source": "Kerala tourism portal",
        "estimated_cost": 12000,
    },
    {
        "destination": "Jaipur",
        "state": "Rajasthan",
        "category": "Heritage",
        "tags": ["heritage", "culture", "shopping", "food"],
        "summary": "Jaipur offers forts, palaces, markets, and heritage walks with strong cultural and local food recommendations.",
        "source": "Rajasthan tourism resources",
        "estimated_cost": 10000,
    },
    {
        "destination": "Varanasi",
        "state": "Uttar Pradesh",
        "category": "Spiritual",
        "tags": ["temple", "culture", "heritage", "ganges"],
        "summary": "Varanasi is a pilgrimage destination with temples, ghats, evening rituals, and strong heritage value for spiritual tourism.",
        "source": "Government and heritage tourism sources",
        "estimated_cost": 7000,
    },
    {
        "destination": "Manali",
        "state": "Himachal Pradesh",
        "category": "Adventure",
        "tags": ["mountains", "adventure", "nature"],
        "summary": "Manali suits travelers seeking mountain drives, scenic viewpoints, and adventure-based travel within a moderate budget.",
        "source": "Himachal tourism and travel guides",
        "estimated_cost": 11000,
    },
]


def search_knowledge_base(query: str, limit: int = 5) -> list[dict[str, Any]]:
    q = (query or "").lower()
    matches = []

    for item in KNOWLEDGE_BASE:
        haystack = " ".join([
            item["destination"],
            item["state"],
            item["category"],
            " ".join(item["tags"]),
            item["summary"],
        ]).lower()

        score = 0
        for token in q.replace("-", " ").split():
            if token in haystack:
                score += 2
        if score > 0:
            matches.append({**item, "score": score})

    matches.sort(key=lambda item: item["score"], reverse=True)
    return matches[:limit]
