from __future__ import annotations

import os
import tempfile
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine, inspect, text
from sqlalchemy.engine import URL
from sqlalchemy.orm import declarative_base, sessionmaker

BASE_DIR = Path(__file__).resolve().parents[2]
DB_PATH = BASE_DIR / "travel.db"
load_dotenv(BASE_DIR.parent / ".env")


def _resolve_database_url(
    database_url: str | None,
    *,
    is_vercel: bool,
    db_path: Path,
    temp_dir: Path,
) -> str:
    if is_vercel and (not database_url or database_url.startswith("sqlite:")):
        return URL.create(
            "sqlite",
            database=str(temp_dir / "travel-planner.db"),
        ).render_as_string(hide_password=False)

    if database_url:
        if database_url.startswith("postgres://"):
            return database_url.replace("postgres://", "postgresql+psycopg://", 1)
        if database_url.startswith("postgresql://"):
            return database_url.replace("postgresql://", "postgresql+psycopg://", 1)
        return database_url

    return URL.create("sqlite", database=str(db_path)).render_as_string(hide_password=False)


SQLALCHEMY_DATABASE_URL = _resolve_database_url(
    os.getenv("DATABASE_URL"),
    is_vercel=bool(os.getenv("VERCEL")),
    db_path=DB_PATH,
    temp_dir=Path(tempfile.gettempdir()),
)
connect_args = (
    {"check_same_thread": False}
    if SQLALCHEMY_DATABASE_URL.startswith("sqlite:")
    else {}
)

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args=connect_args,
    future=True,
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def seed_default_destinations() -> None:
    from app.models.models import Destination

    db = SessionLocal()
    try:
        if db.query(Destination).count() > 0:
            return

        default_destinations = [
            {
                "name": "Tirupati",
                "state": "Andhra Pradesh",
                "region": "South India",
                "category": "Spiritual",
                "description": "Famous pilgrimage destination with the Tirumala Temple and spiritual travel framework.",
                "best_for": "Temples, spiritual travel, family comfort",
                "latitude": 13.6288,
                "longitude": 79.4192,
                "source": "Official tourism and temple sources",
                "last_updated": "2026-10-01",
            },
            {
                "name": "Kerala",
                "state": "Kerala",
                "region": "South India",
                "category": "Nature",
                "description": "Backwaters, beaches, hill stations, and culinary experiences across the state.",
                "best_for": "Family vacation, nature, relaxed food travel",
                "latitude": 10.8505,
                "longitude": 76.2711,
                "source": "Kerala tourism sources",
                "last_updated": "2026-10-01",
            },
            {
                "name": "Jaipur",
                "state": "Rajasthan",
                "region": "North India",
                "category": "Heritage",
                "description": "Historic forts, royal palaces, markets and vibrant heritage experiences.",
                "best_for": "Culture, heritage, shopping, food",
                "latitude": 26.9124,
                "longitude": 75.7873,
                "source": "Rajasthan tourism portal",
                "last_updated": "2026-10-01",
            },
            {
                "name": "Varanasi",
                "state": "Uttar Pradesh",
                "region": "North India",
                "category": "Spiritual",
                "description": "Sacred city on the Ganges with temple visits, ghats, and evening rituals.",
                "best_for": "Spiritual travel, heritage, riverfront culture",
                "latitude": 25.3176,
                "longitude": 82.9739,
                "source": "Uttar Pradesh tourism sources",
                "last_updated": "2026-10-01",
            },
            {
                "name": "Manali",
                "state": "Himachal Pradesh",
                "region": "North India",
                "category": "Adventure",
                "description": "Mountain destination known for snow routes, trekking, and family scenic drives.",
                "best_for": "Adventure, mountains, honeymoon travel",
                "latitude": 32.2432,
                "longitude": 77.1892,
                "source": "Himachal tourism sources",
                "last_updated": "2026-10-01",
            },
        ]

        for item in default_destinations:
            db.add(Destination(**item))
        db.commit()
    finally:
        db.close()


def create_db_and_tables() -> None:
    from app.models.models import Base as ModelBase

    ModelBase.metadata.create_all(bind=engine)
    itinerary_columns = {
        column["name"]
        for column in inspect(engine).get_columns("travel_itineraries")
    }
    if "generated_itinerary" not in itinerary_columns:
        with engine.begin() as connection:
            connection.execute(text(
                "ALTER TABLE travel_itineraries "
                "ADD COLUMN generated_itinerary TEXT"
            ))

    preference_columns = {
        column["name"]
        for column in inspect(engine).get_columns("saved_trip_preferences")
    }
    if "generated_itinerary" not in preference_columns:
        with engine.begin() as connection:
            connection.execute(text(
                "ALTER TABLE saved_trip_preferences "
                "ADD COLUMN generated_itinerary TEXT NOT NULL DEFAULT '{}'"
            ))
    seed_default_destinations()
