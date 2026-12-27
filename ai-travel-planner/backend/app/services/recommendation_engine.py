from __future__ import annotations

from typing import Any


DESTINATION_PROFILES = [
    {
        "name": "Tirupati",
        "category": "Spiritual",
        "budget_fit": 0.95,
        "interest_fit": 0.96,
        "duration_fit": 0.92,
        "tags": ["temple", "food", "family", "budget"],
    },
    {
        "name": "Kerala",
        "category": "Nature",
        "budget_fit": 0.9,
        "interest_fit": 0.85,
        "duration_fit": 0.95,
        "tags": ["nature", "beach", "food", "family"],
    },
    {
        "name": "Jaipur",
        "category": "Heritage",
        "budget_fit": 0.88,
        "interest_fit": 0.82,
        "duration_fit": 0.9,
        "tags": ["culture", "history", "shopping", "food"],
    },
    {
        "name": "Manali",
        "category": "Adventure",
        "budget_fit": 0.82,
        "interest_fit": 0.9,
        "duration_fit": 0.85,
        "tags": ["mountains", "adventure", "nature"],
    },
    {
        "name": "Varanasi",
        "category": "Spiritual",
        "budget_fit": 0.9,
        "interest_fit": 0.88,
        "duration_fit": 0.8,
        "tags": ["temple", "culture", "food", "heritage"],
    },
]


def score_destinations(interests: str | list[str], budget: float, duration_days: int, travel_style: str = "comfortable") -> list[dict[str, Any]]:
    interest_list = [item.strip().lower() for item in (interests if isinstance(interests, list) else interests.split(",")) if item.strip()]
    records = []

    for destination in DESTINATION_PROFILES:
        score = (
            destination["budget_fit"] * 0.35
            + destination["interest_fit"] * 0.4
            + destination["duration_fit"] * 0.25
        )

        for tag in interest_list:
            if tag in destination["tags"] or tag in destination["category"].lower():
                score += 0.08

        if travel_style == "luxury":
            score += 0.05
        elif travel_style == "budget":
            score -= 0.04

        if budget < 10000:
            score -= 0.06

        normalized = max(0.1, min(score, 1.0))
        reason = (
            f"Matched {destination['category']} travel with preferences such as {', '.join(interest_list or ['relaxed travel'])} "
            f"and a {travel_style} pace within a {duration_days}-day schedule."
        )
        records.append({
            "destination": destination["name"],
            "category": destination["category"],
            "score": round(normalized, 3),
            "reason": reason,
        })

    records.sort(key=lambda item: item["score"], reverse=True)
    return records
