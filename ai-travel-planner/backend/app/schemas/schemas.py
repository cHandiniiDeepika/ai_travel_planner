from __future__ import annotations

from datetime import date
from typing import Any, Optional

from pydantic import BaseModel, Field


class DestinationCreate(BaseModel):
    name: str
    state: str
    region: Optional[str] = None
    category: str
    description: Optional[str] = None
    best_for: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    source: Optional[str] = None
    last_updated: Optional[str] = None


class UserRegister(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class TripPlanRequest(BaseModel):
    start_city: str
    destination: str
    start_date: date
    end_date: date
    travelers: int = Field(default=1, ge=1)
    budget: float = Field(default=0.0, ge=0)
    travel_style: str = "comfortable"
    interests: list[str] = Field(default_factory=list)
    food_preferences: str = "any"
    transportation: str = "train"
    accommodation: str = "budget"
    pace: str = "balanced"
    requirements: Optional[str] = None


class ChatMessage(BaseModel):
    message: str
    itinerary_id: Optional[int] = None


class ItinerarySummary(BaseModel):
    itinerary_id: int
    destination: str
    total_budget: float
    day_count: int


class ItineraryCreate(BaseModel):
    destination: str
    start_date: date
    end_date: date
    budget: float = 0.0
    travel_style: Optional[str] = 'comfortable'
    notes: Optional[str] = None
    generated_itinerary: Optional[dict[str, Any]] = None


class ItineraryUpdate(BaseModel):
    destination: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    budget: Optional[float] = None
    travel_style: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None
