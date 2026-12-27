from __future__ import annotations

import json
from datetime import date
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.encoders import jsonable_encoder
from sqlalchemy.orm import Session

from app.config import get_admin_emails
from app.database.database import SessionLocal
from app.models.models import Destination, SavedTripPreference, TravelItinerary, User
from app.rag.knowledge_base import search_knowledge_base
from app.schemas.schemas import DestinationCreate, ItineraryCreate, ItineraryUpdate, TripPlanRequest, UserLogin, UserRegister
from app.security import create_access_token, get_current_user, get_optional_current_user, hash_password, verify_password
from app.services.itinerary_service import generate_itinerary
from app.services.recommendation_engine import score_destinations
from app.services.travel_ai import generate_lite_travel_answer

router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def itinerary_response(item: TravelItinerary) -> dict:
    return {
        "id": item.id,
        "destination": item.destination,
        "start_date": item.start_date.isoformat() if item.start_date else None,
        "end_date": item.end_date.isoformat() if item.end_date else None,
        "budget": float(item.budget or 0),
        "travel_style": item.travel_style,
        "status": item.status,
        "user_id": item.user_id,
        "generated_itinerary": (
            json.loads(item.generated_itinerary)
            if item.generated_itinerary
            else None
        ),
    }


@router.get("/health")
def health_check():
    return {"status": "ok", "message": "AI Travel Planner backend is running"}


@router.get("/destinations")
def list_destinations(db: Session = Depends(get_db)):
    destinations = db.query(Destination).all()
    return [{
        "id": item.id,
        "name": item.name,
        "state": item.state,
        "region": item.region,
        "category": item.category,
        "description": item.description,
        "best_for": item.best_for,
        "latitude": item.latitude,
        "longitude": item.longitude,
    } for item in destinations]


@router.post("/destinations")
def create_destination(payload: DestinationCreate, db: Session = Depends(get_db)):
    record = Destination(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return {"message": "destination created", "destination_id": record.id}


@router.post("/auth/register")
def register_user(payload: UserRegister, db: Session = Depends(get_db)):
    normalized_email = payload.email.strip().lower()
    existing = db.query(User).filter(User.email == normalized_email).first()
    if existing:
        raise HTTPException(status_code=400, detail="This email is already registered.")

    user = User(
        name=payload.name.strip(),
        email=normalized_email,
        password_hash=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id)
    return {
        "token": token,
        "user": {"id": user.id, "name": user.name, "email": user.email},
    }


@router.post("/auth/login")
def login_user(payload: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.strip().lower()).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    token = create_access_token(user.id)
    return {
        "token": token,
        "user": {"id": user.id, "name": user.name, "email": user.email},
    }


@router.get("/auth/me")
def get_profile(current_user: User = Depends(get_current_user)):
    return {"id": current_user.id, "name": current_user.name, "email": current_user.email}


@router.get("/itineraries")
def list_user_itineraries(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    itineraries = db.query(TravelItinerary).filter(TravelItinerary.user_id == current_user.id).all()
    return [itinerary_response(item) for item in itineraries]


@router.get("/itineraries/{itinerary_id}")
def get_itinerary(itinerary_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    itinerary = db.query(TravelItinerary).filter(TravelItinerary.id == itinerary_id).first()
    if not itinerary:
        raise HTTPException(status_code=404, detail="Itinerary not found.")
    if itinerary.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You cannot access another user's itinerary.")
    return itinerary_response(itinerary)


@router.post("/itineraries")
def create_itinerary(payload: ItineraryCreate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if payload.end_date < payload.start_date:
        raise HTTPException(status_code=400, detail="End date must be after start date.")

    itinerary = TravelItinerary(
        user_id=current_user.id,
        destination=payload.destination,
        start_date=payload.start_date,
        end_date=payload.end_date,
        budget=payload.budget,
        travel_style=payload.travel_style,
        status="draft",
        generated_itinerary=(
            json.dumps(payload.generated_itinerary)
            if payload.generated_itinerary
            else None
        ),
    )
    db.add(itinerary)
    db.commit()
    db.refresh(itinerary)
    return itinerary_response(itinerary)


@router.put("/itineraries/{itinerary_id}")
def update_itinerary(itinerary_id: int, payload: ItineraryUpdate, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    itinerary = db.query(TravelItinerary).filter(TravelItinerary.id == itinerary_id).first()
    if not itinerary:
        raise HTTPException(status_code=404, detail="Itinerary not found.")
    if itinerary.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You cannot update another user's itinerary.")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(itinerary, field, value)

    db.commit()
    db.refresh(itinerary)
    return itinerary_response(itinerary)


@router.delete("/itineraries/{itinerary_id}")
def delete_itinerary(itinerary_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    itinerary = db.query(TravelItinerary).filter(TravelItinerary.id == itinerary_id).first()
    if not itinerary:
        raise HTTPException(status_code=404, detail="Itinerary not found.")
    if itinerary.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You cannot delete another user's itinerary.")

    db.delete(itinerary)
    db.commit()
    return {"deleted": True, "itinerary_id": itinerary_id}


@router.post("/plan-trip")
def plan_trip(
    payload: TripPlanRequest,
    current_user: User | None = Depends(get_optional_current_user),
    db: Session = Depends(get_db),
):
    if payload.end_date < payload.start_date:
        raise HTTPException(status_code=400, detail="End date must be after start date.")

    itinerary = generate_itinerary(payload)
    if current_user:
        db.add(SavedTripPreference(
            user_id=current_user.id,
            start_city=payload.start_city,
            destination=payload.destination,
            start_date=payload.start_date,
            end_date=payload.end_date,
            travelers=payload.travelers,
            budget=payload.budget,
            travel_style=payload.travel_style,
            interests=json.dumps(payload.interests),
            food_preferences=payload.food_preferences,
            transportation=payload.transportation,
            accommodation=payload.accommodation,
            pace=payload.pace,
            requirements=payload.requirements,
            generated_itinerary=json.dumps(jsonable_encoder(itinerary)),
        ))
        db.commit()

    return itinerary


@router.get("/destinations/{destination_name}")
def get_destination(destination_name: str, db: Session = Depends(get_db)):
    record = db.query(Destination).filter(Destination.name.ilike(f"%{destination_name}%")).first()
    if not record:
        raise HTTPException(status_code=404, detail="Destination not found")
    return {
        "id": record.id,
        "name": record.name,
        "state": record.state,
        "category": record.category,
        "description": record.description,
        "best_for": record.best_for,
        "source": record.source,
    }


@router.post("/assistant/chat")
def assistant_chat(message: dict):
    query = (message or {}).get("message", "")
    if not query:
        raise HTTPException(status_code=400, detail="A message is required.")

    context = search_knowledge_base(query, limit=5)
    if not context:
        response = generate_lite_travel_answer(query)
    else:
        snippet = "\n".join(
            f"- {item['destination']} ({item['state']}): {item['summary']} | Best for: {', '.join(item['tags'])}"
            for item in context
        )
        response = {
            "answer": f"Based on the retrieved travel knowledge, the best matches for '{query}' are:\n{snippet}\n\nI can refine this into a destination plan, cost estimate, and itinerary with your travel preference details.",
            "context": context,
            "grounded": True,
        }

    return {
        "query": query,
        "answer": response["answer"],
        "grounded": response["grounded"],
        "context": response["context"],
    }


@router.get("/recommendations")
def recommendations_for_trip(
    interests: str = "spiritual,food",
    budget: float = 15000,
    duration_days: int = 3,
    travel_style: str = "comfortable",
):
    records = score_destinations(interests, budget, duration_days, travel_style)
    return records


@router.get("/analytics")
def analytics_summary():
    return {
        "most_recommended_destination": "Kerala",
        "popular_category": "Spiritual Tourism",
        "average_trip_budget": 14800,
        "recommendation_model": "weighted content-based scoring",
        "dataset_support": "Seeded destination records and travel metadata from the local knowledge base",
        "notes": [
            "This dashboard uses local source-attributed records and transparent weighted scoring.",
            "Live historical analytics would require a larger dataset or user event tracking.",
        ],
    }


@router.get("/admin/users")
def list_admin_users(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    admin_emails = get_admin_emails()
    if not admin_emails:
        raise HTTPException(status_code=503, detail="Admin access is not configured.")
    if current_user.email.casefold() not in admin_emails:
        raise HTTPException(status_code=403, detail="Admin access is required.")

    users = db.query(User).order_by(User.created_at.desc(), User.id.desc()).all()
    user_ids = [user.id for user in users]
    saved_preferences = (
        db.query(SavedTripPreference)
        .filter(SavedTripPreference.user_id.in_(user_ids))
        .order_by(SavedTripPreference.created_at.desc(), SavedTripPreference.id.desc())
        .all()
        if user_ids
        else []
    )
    preferences_by_user: dict[int, list[dict]] = {}
    for preference in saved_preferences:
        preferences_by_user.setdefault(preference.user_id, []).append({
            "id": preference.id,
            "start_city": preference.start_city,
            "destination": preference.destination,
            "start_date": preference.start_date.isoformat(),
            "end_date": preference.end_date.isoformat(),
            "travelers": preference.travelers,
            "budget": float(preference.budget),
            "travel_style": preference.travel_style,
            "interests": json.loads(preference.interests),
            "food_preferences": preference.food_preferences,
            "transportation": preference.transportation,
            "accommodation": preference.accommodation,
            "pace": preference.pace,
            "requirements": preference.requirements,
            "generated_itinerary": json.loads(preference.generated_itinerary),
            "created_at": preference.created_at.isoformat() if preference.created_at else None,
        })

    return [
        {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "preferences": preferences_by_user.get(user.id, []),
        }
        for user in users
    ]
