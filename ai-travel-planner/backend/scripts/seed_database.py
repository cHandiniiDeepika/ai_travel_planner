from __future__ import annotations

from app.database.database import SessionLocal, create_db_and_tables
from app.models.models import Destination

SEED_DATA = [
    {
        "name": "Tirupati",
        "state": "Andhra Pradesh",
        "region": "South India",
        "category": "Spiritual",
        "description": "Famous pilgrimage destination with the Tirumala Temple and strong spiritual tourism demand.",
        "best_for": "Temples, spiritual travel, family trips",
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
        "description": "Backwaters, hill stations, beaches, and ayurveda-focused tourism experiences.",
        "best_for": "Family vacation, nature, food, relaxed travel",
        "latitude": 10.8505,
        "longitude": 76.2711,
        "source": "Kerala tourism portals",
        "last_updated": "2026-10-01",
    },
    {
        "name": "Jaipur",
        "state": "Rajasthan",
        "region": "North India",
        "category": "Heritage",
        "description": "Historic forts, royal palaces, and vibrant bazaars.",
        "best_for": "Culture, heritage, shopping",
        "latitude": 26.9124,
        "longitude": 75.7873,
        "source": "Rajasthan tourism portal",
        "last_updated": "2026-10-01",
    },
    {
        "name": "Manali",
        "state": "Himachal Pradesh",
        "region": "North India",
        "category": "Adventure",
        "description": "Mountain getaway with snow views, trekking, and scenic landscapes.",
        "best_for": "Adventure, mountains, honeymoon",
        "latitude": 32.2432,
        "longitude": 77.1892,
        "source": "Himachal tourism sources",
        "last_updated": "2026-10-01",
    },
    {
        "name": "Varanasi",
        "state": "Uttar Pradesh",
        "region": "North India",
        "category": "Spiritual",
        "description": "Sacred city on the Ganges with temples and evening ghat rituals.",
        "best_for": "Spiritual travel, heritage, riverfront evenings",
        "latitude": 25.3176,
        "longitude": 82.9739,
        "source": "Uttar Pradesh tourism and heritage sources",
        "last_updated": "2026-10-01",
    },
]


def seed_data():
    create_db_and_tables()
    db = SessionLocal()
    try:
        existing = db.query(Destination).count()
        if existing > 0:
            print("Seed data already present.")
            return

        for item in SEED_DATA:
            db.add(Destination(**item))
        db.commit()
        print(f"Inserted {len(SEED_DATA)} seed destinations.")
    finally:
        db.close()


if __name__ == "__main__":
    seed_data()
