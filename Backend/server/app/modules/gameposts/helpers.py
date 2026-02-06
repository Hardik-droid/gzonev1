# server/app/modules/gameposts/helpers.py
from sqlalchemy.orm import Session
import logging
from .models import GamePost
from .schemas import GamePostOut, GamePostPublicCard


def gamepost_to_out(db: Session, gamepost: GamePost) -> GamePostOut:
    """Flatten normalized 1-to-many GamePost model to GamePostOut schema."""
    try:
        # Get data from lists (take first entry if available)
        # Use safe access to avoid errors if relationships are missing or None
        hero = gamepost.hero[0] if gamepost.hero else None
        storyline = gamepost.storyline[0] if gamepost.storyline else None
        gameplay = gamepost.gameplay[0] if gamepost.gameplay else None
        # qco = gamepost.quick_control_overview[0] if gamepost.quick_control_overview else None # Not used in output schema explicitly yet
        sys_req = gamepost.system_requirement[0] if gamepost.system_requirement else None
        info = gamepost.game_info[0] if gamepost.game_info else None
        
        # Helper to safely get lists
        def get_list(rel):
            return rel if rel is not None else []

        # Mapping to flat structure
        data = {
            "game_post_id": gamepost.game_post_id,
            "slug": gamepost.slug,
            "status": gamepost.status,
            "publish_at": gamepost.publish_at,
            "created_at": gamepost.created_at,
            "updated_at": gamepost.updated_at,
            
            # Basic Info
            "title": hero.game_title if hero and hero.game_title else "Untitled",
            "short_description": hero.game_desc_short if hero else None,
            "poster_url": hero.background_img if hero else None,
            
            "developer": info.developer if info else None,
            "publisher": info.publisher if info else None,
            "release_date": info.release_date if info else None,
            "genres": [g.strip() for g in info.genres.split(",")] if info and info.genres else [],
            "platforms": [p.strip() for p in info.platforms.split(",")] if info and info.platforms else [],
            
            # Story
            "storyline": storyline.paragraphs if storyline else None,
            
            # Gameplay
            "mechanics": [m.mechanic_text for m in get_list(gamepost.mechanics) if m.mechanic_text],
            "gameplay": [
                {
                    "gameplay_title": g.gameplay_title,
                    "gameplay_title_desc": g.gameplay_title_desc,
                    "paragraph": g.paragraph
                }
                for g in get_list(gamepost.gameplay)
            ],
            "gameplay_paragraph": gameplay.paragraph if gameplay else None,
            
            # Controls - Initialized empty, filled below
            "controls": {},
            
            # System Requirements
            "os_min": sys_req.os_min if sys_req else None,
            "os_rec": sys_req.os_rec if sys_req else None,
            "cpu_min": sys_req.processor_min if sys_req else None,
            "cpu_rec": sys_req.processor_rec if sys_req else None,
            "ram_min": sys_req.memory_min if sys_req else None,
            "ram_rec": sys_req.memory_rec if sys_req else None,
            "gpu_min": sys_req.graphics_min if sys_req else None,
            "gpu_rec": sys_req.graphics_rec if sys_req else None,
            "storage_min": sys_req.storage_min if sys_req else None,
            "storage_rec": sys_req.storage_rec if sys_req else None,
            "directx": sys_req.directx_min if sys_req else None,
            
            # Lists - Safely handle None values in required fields by providing defaults
            "modes": [
                {
                    "mode": m.mode_title or "Unknown Mode", 
                    "description": m.mode_titledesc or ""
                } 
                for m in get_list(gamepost.modes)
            ],
            "dlcs": [
                {
                    "title": d.dlc_pt or "Unknown DLC", 
                    "description": d.description, 
                    "image_url": d.image_url
                } 
                for d in get_list(gamepost.dlcs)
            ],
            "awards": [
                {
                    "title": a.aa_pt or "Unknown Award"
                } 
                for a in get_list(gamepost.awards_and_achievements)
            ],
            "achievements": [
                {
                    "title": a.title or "Unknown Achievement", 
                    "description": a.description
                } 
                for a in get_list(gamepost.achievements)
            ],
            "expert_reviews": [
                {
                    "site": r.site or "Unknown Site", 
                    "quote": r.quote, 
                    "rating": r.rating, 
                    "max_rating": r.max_rating
                } 
                for r in get_list(gamepost.expert_reviews)
            ],
            "user_reviews": [
                {
                    "username": r.username or "Anonymous", 
                    "comment": r.comment, 
                    "rating": r.rating
                } 
                for r in get_list(gamepost.user_reviews)
            ],
            "similar_games": [], # TODO: Populate from SimilarContent if table exists
            "images": [c.upload for c in get_list(gamepost.carousel) if c.upload],
            # Safely get first trailer
            "trailer_url": next(
                (c.yt_url_official for c in get_list(gamepost.carousel) if c.yt_url_official), 
                None
            ),
        }

        # Reconstruct Controls Dictionary
        controls_dict = {}
        for c in get_list(gamepost.controls):
            if not c.category: continue
            if c.category not in controls_dict:
                controls_dict[c.category] = []
            if c.control_text:
                controls_dict[c.category].append(c.control_text)
        data["controls"] = controls_dict
        
        return GamePostOut(**data)

    except Exception as e:
        # Log the full error with stack trace for debugging
        logging.exception(f"CRITICAL ERROR in gamepost_to_out for post ID {getattr(gamepost, 'game_post_id', 'unknown')}: {e}")
        
        # Return a fallback object so the API doesn't crash completely, 
        # but the frontend will see it's an error state.
        error_msg = str(e)
        return GamePostOut(
            game_post_id=gamepost.game_post_id if gamepost else 0,
            title="Error loading game data",
            short_description=None,
            slug=gamepost.slug if gamepost and gamepost.slug else "error",
            created_at=gamepost.created_at if gamepost else None,
            updated_at=gamepost.updated_at if gamepost else None,
            status="draft"
        )


def gamepost_to_public_card(gamepost: GamePost) -> GamePostPublicCard:
    """Convert a GamePost model to GamePostPublicCard schema."""
    try:
        hero = gamepost.hero[0] if gamepost.hero else None
        info = gamepost.game_info[0] if gamepost.game_info else None
        
        return GamePostPublicCard(
            game_post_id=gamepost.game_post_id,
            slug=gamepost.slug or "",
            title=hero.game_title if hero and hero.game_title else "Untitled",
            poster_url=hero.background_img if hero else None,
            developer=info.developer if info else None,
            release_date=info.release_date if info else None,
            genres=[g.strip() for g in info.genres.split(",")] if info and info.genres else [],
            short_description=hero.game_desc_short if hero else None
        )
    except Exception as e:
        logging.error(f"Error in gamepost_to_public_card: {e}")
        # Fallback
        return GamePostPublicCard(
            game_post_id=gamepost.game_post_id,
            slug="error",
            title="Error loading card"
        )
