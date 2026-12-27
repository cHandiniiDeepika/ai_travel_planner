from __future__ import annotations

from datetime import date, datetime, timezone
from typing import Optional

from sqlalchemy import Boolean, Column, Date, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.database.database import Base


def _utc_date() -> date:
    return datetime.now(timezone.utc).date()


def _utc_datetime() -> datetime:
    return datetime.now(timezone.utc).replace(tzinfo=None)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(Date, default=_utc_date)

    itineraries = relationship("TravelItinerary", back_populates="user")
    trip_preferences = relationship("SavedTripPreference", back_populates="user", cascade="all, delete-orphan")


class Destination(Base):
    __tablename__ = "destinations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    state = Column(String, nullable=False)
    region = Column(String, nullable=True)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    best_for = Column(Text, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    source = Column(String, nullable=True)
    last_updated = Column(String, nullable=True)

    attractions = relationship("Attraction", back_populates="destination")


class Attraction(Base):
    __tablename__ = "attractions"

    id = Column(Integer, primary_key=True, index=True)
    destination_id = Column(Integer, ForeignKey("destinations.id"), nullable=False)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    estimated_cost = Column(Float, default=0.0)
    visit_duration_hours = Column(Float, default=2.0)
    tags = Column(Text, nullable=True)
    source = Column(String, nullable=True)

    destination = relationship("Destination", back_populates="attractions")


class TravelItinerary(Base):
    __tablename__ = "travel_itineraries"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    destination = Column(String, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    budget = Column(Float, default=0.0)
    travel_style = Column(String, nullable=True)
    status = Column(String, default="draft")
    generated_itinerary = Column(Text, nullable=True)

    user = relationship("User", back_populates="itineraries")
    days = relationship("ItineraryDay", back_populates="itinerary", cascade="all, delete-orphan")


class ItineraryDay(Base):
    __tablename__ = "itinerary_days"

    id = Column(Integer, primary_key=True, index=True)
    itinerary_id = Column(Integer, ForeignKey("travel_itineraries.id"), nullable=False)
    day_number = Column(Integer, nullable=False)
    date = Column(Date, nullable=False)
    note = Column(Text, nullable=True)

    itinerary = relationship("TravelItinerary", back_populates="days")
    activities = relationship("ItineraryActivity", back_populates="day", cascade="all, delete-orphan")


class ItineraryActivity(Base):
    __tablename__ = "itinerary_activities"

    id = Column(Integer, primary_key=True, index=True)
    day_id = Column(Integer, ForeignKey("itinerary_days.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    time_of_day = Column(String, nullable=False)
    location = Column(String, nullable=True)
    estimated_cost = Column(Float, default=0.0)
    order_index = Column(Integer, default=0)

    day = relationship("ItineraryDay", back_populates="activities")


class UserPreference(Base):
    __tablename__ = "user_preferences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    destination = Column(String, nullable=True)
    interests = Column(Text, nullable=True)
    food_preferences = Column(String, nullable=True)
    travel_style = Column(String, nullable=True)
    budget = Column(Float, nullable=True)
    accessibility = Column(Text, nullable=True)
    created_at = Column(Date, default=_utc_date)


class SavedTripPreference(Base):
    __tablename__ = "saved_trip_preferences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    start_city = Column(String, nullable=False)
    destination = Column(String, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    travelers = Column(Integer, nullable=False)
    budget = Column(Float, nullable=False)
    travel_style = Column(String, nullable=False)
    interests = Column(Text, nullable=False)
    food_preferences = Column(String, nullable=False)
    transportation = Column(String, nullable=False)
    accommodation = Column(String, nullable=False)
    pace = Column(String, nullable=False)
    requirements = Column(Text, nullable=True)
    generated_itinerary = Column(Text, nullable=False, default="{}")
    created_at = Column(DateTime, default=_utc_datetime, nullable=False)

    user = relationship("User", back_populates="trip_preferences")


class BudgetEstimate(Base):
    __tablename__ = "budget_estimates"

    id = Column(Integer, primary_key=True, index=True)
    itinerary_id = Column(Integer, ForeignKey("travel_itineraries.id"), nullable=True)
    transport = Column(Float, default=0.0)
    accommodation = Column(Float, default=0.0)
    food = Column(Float, default=0.0)
    attraction_fees = Column(Float, default=0.0)
    local_travel = Column(Float, default=0.0)
    activities = Column(Float, default=0.0)
    miscellaneous = Column(Float, default=0.0)
    total = Column(Float, default=0.0)


class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    message = Column(Text, nullable=False)
    response = Column(Text, nullable=False)
    created_at = Column(Date, default=_utc_date)


class RecommendationRecord(Base):
    __tablename__ = "recommendation_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    destination = Column(String, nullable=False)
    score = Column(Float, default=0.0)
    reason = Column(Text, nullable=True)
    created_at = Column(Date, default=_utc_date)
