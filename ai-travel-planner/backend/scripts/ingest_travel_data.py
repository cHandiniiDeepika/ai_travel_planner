from __future__ import annotations

import json
from pathlib import Path

from app.database.database import SessionLocal, create_db_and_tables
from app.models.models import Destination

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = BASE_DIR / "data" / "travel_knowledge.json"


def ingest_data():
    create_db_and_tables()
    if not DATA_PATH.exists():
        raise FileNotFoundError(f"Missing knowledge file: {DATA_PATH}")

    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    db = SessionLocal()
    try:
        existing = db.query(Destination).count()
        if existing > 0:
            print("Destination records already present; skipping ingestion.")
            return

        for item in records:
            db.add(Destination(
                name=item["destination"],
                state=item["state"],
                category=item["category"],
                description=item["summary"],
                best_for=", ".join(item["tags"]),
                source=item["source"],
                last_updated="2026-10-01",
            ))

        db.commit()
        print(f"Inserted {len(records)} knowledge records into the database.")
    finally:
        db.close()


if __name__ == "__main__":
    ingest_data()
