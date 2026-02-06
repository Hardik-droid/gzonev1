"""API dependencies."""
from typing import Optional
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db as get_session

def get_db() -> Session:
    """Database session dependency."""
    yield from get_session()
