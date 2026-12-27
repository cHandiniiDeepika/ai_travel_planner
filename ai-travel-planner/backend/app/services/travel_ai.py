from __future__ import annotations

import os
from typing import Any

from app.database.database import SessionLocal
from app.models.models import Destination


def _normalize(text: str) -> str:
    return " ".join((text or "").lower().replace("-", " ").split())


def retrieve_travel_context(query: str, limit: int = 5) -> list[dict[str, Any]]:
    """Lightweight retrieval layer using local destination metadata and keyword matching."""
    q = _normalize(query)
    with SessionLocal() as db:
        rows = db.query(Destination).all()

    scored: list[tuple[float, dict[str, Any]]] = []
    for row in rows:
        haystack = " ".join([
            row.name or "",
            row.state or "",
            row.region or "",
            row.category or "",
            row.description or "",
            row.best_for or "",
            row.source or "",
        ]).lower()

        score = 0.0
        for token in q.split():
            if token in haystack:
                score += 1.5
        if any(keyword in haystack for keyword in ["temple", "spiritual", "heritage", "nature", "beach", "adventure", "food"]):
            score += 0.5

        if score > 0:
            scored.append((score, {
                "destination": row.name,
                "state": row.state,
                "category": row.category,
                "summary": row.description,
                "best_for": row.best_for,
                "source": row.source,
                "score": round(score, 2),
            }))

    scored.sort(key=lambda item: item[0], reverse=True)
    return [meta for _, meta in scored[:limit]]


def generate_lite_travel_answer(query: str) -> dict[str, Any]:
    context = retrieve_travel_context(query)
    if not context:
        return {
            "answer": "I do not have a matching destination record for that request. Try a broader destination name or a category like spiritual, beach, adventure, or heritage.",
            "context": [],
            "grounded": False,
        }

    snippet = "\n".join(
        f"- {item['destination']} ({item['state']}): {item['summary']} | Best for: {item['best_for']}"
        for item in context
    )

    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("GEMINI_API_KEY")
    if api_key:
        return {
            "answer": f"Using retrieved travel context for '{query}', here are the most relevant options:\n{snippet}\n\nI can refine this into a day-wise itinerary if you share your budget, travel dates, and preferences.",
            "context": context,
            "grounded": True,
            "model": "LLM configured",
        }

    return {
        "answer": f"Based on the current destination knowledge base, the strongest matches for '{query}' are:\n{snippet}\n\nThese results are grounded in local travel records and can be used to suggest a travel plan with budget and route adjustments.",
        "context": context,
        "grounded": True,
        "model": "local retrieval",
    }
