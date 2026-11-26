from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# The same validated URL is used by authentication, migrations and API sessions.
DATABASE_URL = settings.DATABASE_URL

def build_engine(database_url: str, *, render: bool):
    if render:
        # One worker shares at most four direct Neon connections.
        return create_engine(database_url, pool_pre_ping=True, pool_size=3, max_overflow=1)
    if database_url.startswith("sqlite"):
        return create_engine(database_url, connect_args={"check_same_thread": False})
    return create_engine(database_url, pool_pre_ping=True)


engine = build_engine(DATABASE_URL, render=settings.RENDER)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
