# server/app/admin/routes/gameposts.py
from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import Optional
import logging

from app.admin.deps import get_db, get_current_admin
from app.modules.gameposts.schemas import GamePostIn, GamePostOut
from app.modules.gameposts import repository as repo
from app.modules.gameposts import service as svc
from app.modules.gameposts.helpers import gamepost_to_out
from app.modules.gameposts.models import GamePost, Hero

router = APIRouter()


@router.get("")
def list_all(
    status: str | None = Query(None, pattern="^(all|draft|scheduled|published)$"),
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """List all gameposts for admin — lightweight, no heavy serialization."""
    if status == "all":
        status = None

    # Single query: join Hero to get title in one shot
    qry = db.query(
        GamePost.game_post_id,
        GamePost.slug,
        GamePost.status,
        GamePost.created_at,
        GamePost.updated_at,
        Hero.game_title,
    ).outerjoin(Hero, Hero.game_post_id == GamePost.game_post_id)

    if status:
        qry = qry.filter(GamePost.status == status)

    rows = qry.order_by(GamePost.created_at.desc()).limit(limit).offset(offset).all()

    # Counts — single query with conditional aggregation
    counts = db.query(
        func.count(GamePost.game_post_id).label("total"),
        func.count(GamePost.game_post_id).filter(GamePost.status == "published").label("published"),
        func.count(GamePost.game_post_id).filter(GamePost.status == "draft").label("drafts"),
        func.count(GamePost.game_post_id).filter(GamePost.status == "scheduled").label("scheduled"),
    ).first()

    items = [
        {
            "id": r.game_post_id,
            "slug": r.slug,
            "title": r.game_title or "Untitled",
            "status": r.status or "draft",
            "created_at": r.created_at.isoformat() if r.created_at else None,
            "updated_at": r.updated_at.isoformat() if r.updated_at else None,
        }
        for r in rows
    ]

    return {
        "items": items,
        "meta": {
            "total": counts.total if counts else 0,
            "published": counts.published if counts else 0,
            "drafts": counts.drafts if counts else 0,
            "scheduled": counts.scheduled if counts else 0,
            "limit": limit,
            "offset": offset,
        },
    }


@router.get("/{post_id}", response_model=GamePostOut)
def get_gamepost(
    post_id: int,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Get a single gamepost by ID (Admin only)."""
    obj = repo.get_by_id(db, post_id)
    if not obj:
        raise HTTPException(404, "Gamepost not found")
    return gamepost_to_out(db, obj)


@router.post("")
def create_gamepost(
    body: GamePostIn,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Create a new gamepost (Admin only)."""
    try:
        gamepost = svc.create_gamepost(db, body.model_dump())
        db.flush()
        
        return JSONResponse(
            status_code=201,
            content={
                "status": "ok",
                "id": gamepost.game_post_id,
                "slug": gamepost.slug,
                "message": "Gamepost created successfully"
            }
        )
    except Exception as e:
        db.rollback()
        logging.exception(f"Create failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{post_id}")
def update_gamepost(
    post_id: int,
    body: GamePostIn,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Update an existing gamepost (Admin only)."""
    try:
        gamepost = svc.update_gamepost(db, post_id, body.model_dump())
        db.flush()
        
        return JSONResponse(
            content={
                "status": "ok",
                "id": gamepost.game_post_id,
                "slug": gamepost.slug,
                "message": "Gamepost updated successfully"
            }
        )
    except Exception as e:
        db.rollback()
        logging.exception(f"Update failed: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{post_id}")
def delete_gamepost(
    post_id: int,
    db: Session = Depends(get_db),
    admin: dict = Depends(get_current_admin),
):
    """Delete a gamepost (Admin only)."""
    svc.delete_gamepost(db, post_id)
    return {"status": "ok"}
