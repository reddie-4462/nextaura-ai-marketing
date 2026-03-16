from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
import os
from app.models.content import (
    ContentRequest, ContentResponse, ContentInDB,
    PosterRequest, PosterResponse, PosterInDB
)
from app.api.v1.endpoints.auth import get_current_user
from app.services.ai.agents.content_agent import content_agent
from app.services.ai.agents.poster_agent import poster_agent
from app.services.poster_service import poster_service
from app.db.mongodb import db
from app.core.exceptions import AIAPIException, ValidationException
from datetime import datetime

router = APIRouter()


@router.post("/generate", response_model=ContentResponse)
async def generate_content(request: ContentRequest, current_user: dict = Depends(get_current_user)):
    """
    Auto Content Generator

    POST /api/v1/content/generate

    Supports two input shapes:
      - Existing UI:
          business_name, product_description, promotion_goal, platform
      - New backend contract:
          company_name, product_name, offer_details, platform

    Uses Groq (via ContentAgent) to generate three marketing content
    options and the structured fields the existing UI expects.
    """
    # Normalize fields so we can support both payload styles
    company_name = request.company_name or request.business_name
    product_name = request.product_name or request.product_description
    offer_details = request.offer_details or request.promotion_goal

    if not company_name or not product_name or not offer_details:
        raise ValidationException(
            message="Missing required content fields",
            details={
                "required": ["company_name", "product_name", "offer_details"],
                "received": {
                    "company_name": company_name,
                    "product_name": product_name,
                    "offer_details": offer_details
                }
            }
        )

    # 1. Performance Optimization: Cache Check
    # Check if we have recently generated content for this specific combination
    existing_content = await db.generated_content.find_one({
        "business_name": company_name,
        "product_description": product_name,
        "promotion_goal": offer_details,
        "platform": request.platform
    })

    if existing_content:
        # Map DB document back to Response model
        return ContentResponse(
            ad_copy=existing_content["ad_copy"],
            social_media_captions=existing_content["social_media_captions"],
            hashtags=existing_content["hashtags"],
            promotional_message=existing_content["promotional_message"],
            option_1=existing_content["option_1"],
            option_2=existing_content["option_2"],
            option_3=existing_content["option_3"]
        )

    # 2. Proceed with AI Call if not cached
    ai_result = await content_agent.generate_content(
        campaign_name=offer_details,
        product=product_name,
        platform=request.platform,
        company_name=company_name,
    )

    if not ai_result:
        raise AIAPIException(message="Failed to generate content intelligence")

    content_data: dict = {
        "user_id": str(current_user["_id"]),
        "business_name": company_name,
        "product_description": product_name,
        "promotion_goal": offer_details,
        "platform": request.platform,
        "ad_copy": ai_result.ad_copy,
        "social_media_captions": ai_result.social_media_captions,
        "hashtags": ai_result.hashtags,
        "promotional_message": ai_result.promotional_message,
        "option_1": ai_result.option_1.model_dump(),
        "option_2": ai_result.option_2.model_dump(),
        "option_3": ai_result.option_3.model_dump(),
        "created_at": datetime.utcnow(),
    }

    await db.generated_content.insert_one(content_data)
    return ai_result


@router.post("/poster/generate", response_model=PosterResponse)
async def generate_poster(request: PosterRequest, current_user: dict = Depends(get_current_user)):
    """
    Generate and store poster using high-fidelity SDXL model.
    
    POST /api/v1/content/poster/generate
    """
    user_id = str(current_user["_id"])
    
    # 1. Build optimized image generation prompt
    image_prompt = poster_agent.build_image_gen_prompt(
        company_name=request.company_name,
        product_name=request.product_name,
        offer_details=request.offer_details,
        poster_color=request.poster_color,
        poster_style=request.poster_style
    )
    
    # 2. Generate high-fidelity image via SDXL
    image_url = await poster_service.generate_sdxl_poster(image_prompt)
    
    # 3. Fallback to Pillow rendering if AI generation fails or token missing
    if not image_url:
        ai_content = await poster_agent.generate_poster_content(
            company_name=request.company_name,
            product_name=request.product_name,
            offer_details=request.offer_details,
            poster_color=request.poster_color,
            poster_style=request.poster_style,
            theme=request.theme or "modern"
        )
        
        if not ai_content:
            raise AIAPIException(message="Failed to generate poster directives")

        image_url = poster_service.generate_poster_image(
            content=ai_content,
            company_name=request.company_name,
            contact_number=request.contact_number,
            email=request.email,
            poster_color=request.poster_color,
            theme=request.theme or "modern"
        )

    # 4. Store in DB
    poster_data = {
        "user_id": user_id,
        "company_name": request.company_name,
        "product_name": request.product_name,
        "offer_details": request.offer_details,
        "contact_number": request.contact_number,
        "email": request.email,
        "poster_color": request.poster_color,
        "poster_style": request.poster_style,
        "image_url": image_url,
        "created_at": datetime.utcnow()
    }
    
    result = await db.posters.insert_one(poster_data)
    
    return {
        "poster_id": str(result.inserted_id),
        "company_name": request.company_name,
        "product_name": request.product_name,
        "offer_details": request.offer_details,
        "poster_color": request.poster_color,
        "poster_style": request.poster_style,
        "image_url": image_url,
        "created_at": poster_data["created_at"]
    }


@router.get("/poster/history", response_model=list[PosterResponse])
async def get_poster_history(current_user: dict = Depends(get_current_user)):
    """
    Retrieve poster history for the current user.
    
    GET /api/v1/content/poster/history
    """
    history = await db.posters.find({"user_id": str(current_user["_id"])}).sort("created_at", -1).to_list(100)
    
    poster_history = []
    for h in history:
        poster_history.append({
            "poster_id": str(h["_id"]),
            "company_name": h.get("company_name", h.get("company_id", "N/A")),
            "product_name": h["product_name"],
            "offer_details": h.get("offer_details", "N/A"),
            "poster_color": h.get("poster_color", "default"),
            "poster_style": h.get("poster_style", "default"),
            "image_url": h["image_url"],
            "created_at": h["created_at"]
        })
    return poster_history


@router.delete("/poster/{poster_id}")
async def delete_poster(poster_id: str, current_user: dict = Depends(get_current_user)):
    """
    Delete a specific poster from history and local storage.
    
    DELETE /api/v1/content/poster/{poster_id}
    """
    try:
        user_id = str(current_user["_id"])
        
        # 1. Find the poster to get the image_url
        poster = await db.posters.find_one({
            "_id": ObjectId(poster_id),
            "user_id": user_id
        })
        
        if not poster:
            raise HTTPException(status_code=404, detail="Poster not found or not owned by user")
            
        # 2. Delete the physical file
        image_url = poster.get("image_url")
        if image_url:
            poster_service.delete_poster(image_url)
            
        # 3. Delete from DB
        await db.posters.delete_one({"_id": ObjectId(poster_id)})
        
        return {"status": "success", "message": "Poster deleted successfully"}
        
    except Exception as e:
        print(f"Delete failed: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to delete poster: {str(e)}")


@router.get("/history", response_model=list[dict])
async def get_content_history(current_user: dict = Depends(get_current_user)):
    history = await db.generated_content.find({"user_id": str(current_user["_id"])}).to_list(100)
    for h in history:
        h["_id"] = str(h["_id"])
    return history
