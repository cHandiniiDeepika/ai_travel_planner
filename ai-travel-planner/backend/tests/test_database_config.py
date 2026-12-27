from pathlib import Path

from sqlalchemy.engine import make_url

from app.database.database import _resolve_database_url


def test_vercel_uses_writable_sqlite_for_missing_or_sqlite_url(tmp_path: Path):
    for configured_url in (None, "sqlite:///./travel.db"):
        url = make_url(_resolve_database_url(
            configured_url,
            is_vercel=True,
            db_path=tmp_path / "local.db",
            temp_dir=tmp_path,
        ))
        assert url.get_backend_name() == "sqlite"
        assert url.database == str(tmp_path / "travel-planner.db")


def test_postgres_urls_select_psycopg_driver(tmp_path: Path):
    for configured_url in (
        "postgres://user:password@db.example.com/travel",
        "postgresql://user:password@db.example.com/travel",
    ):
        url = make_url(_resolve_database_url(
            configured_url,
            is_vercel=True,
            db_path=tmp_path / "local.db",
            temp_dir=tmp_path,
        ))
        assert url.drivername == "postgresql+psycopg"
        assert url.database == "travel"


def test_local_sqlite_fallback_uses_project_database_path(tmp_path: Path):
    url = make_url(_resolve_database_url(
        None,
        is_vercel=False,
        db_path=tmp_path / "travel.db",
        temp_dir=tmp_path,
    ))
    assert url.database == str(tmp_path / "travel.db")
