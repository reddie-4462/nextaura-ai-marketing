from fastapi import APIRouter, Depends, Body
from app.models.campaign import (
    CampaignRequest, CampaignResponse, CampaignInDB, 
    CampaignPlanRequest, CampaignPlanResponse,
    Campaign, CampaignCreate, CampaignUpdate
)
from app.api.v1.endpoints.auth import get_current_user
from app.services.ai.agents.campaign_agent import campaign_agent
from app.db.mongodb import db
from app.core.exceptions import AIAPIException, ResourceNotFoundException, DatabaseException
from datetime import datetime
from bson import ObjectId
from typing import List

router = APIRouter()

@router.post("/create", response_model=Campaign)
async def create_campaign(campaign: CampaignCreate, current_user: dict = Depends(get_current_user)):
    campaign_dict = campaign.model_dump()
    campaign_dict["user_id"] = str(current_user["_id"])
    if not campaign_dict.get("start_date"):
        campaign_dict["start_date"] = datetime.utcnow()
    
    result = await db.campaigns.insert_one(campaign_dict)
    campaign_dict["_id"] = str(result.inserted_id)
    return campaign_dict

@router.get("/list", response_model=List[Campaign])
async def list_campaigns(current_user: dict = Depends(get_current_user)):
    # Fetch campaigns and sort by start_date descending (newest first)
    campaigns = await db.campaigns.find({"user_id": str(current_user["_id"])}).sort("start_date", -1).to_list(None)
    for c in campaigns:
        c["_id"] = str(c["_id"])
    return campaigns

@router.put("/update", response_model=Campaign)
async def update_campaign(
    campaign_id: str = Body(...),
    update_data: CampaignUpdate = Body(...),
    current_user: dict = Depends(get_current_user)
):
    # Ensure campaign exists and belongs to user
    existing = await db.campaigns.find_one({"_id": ObjectId(campaign_id), "user_id": str(current_user["_id"])})
    if not existing:
        raise ResourceNotFoundException(message="Campaign not found")
    
    update_dict = {k: v for k, v in update_data.model_dump().items() if v is not None}
    if update_dict:
        await db.campaigns.update_one(
            {"_id": ObjectId(campaign_id)},
            {"$set": update_dict}
        )
    
    updated = await db.campaigns.find_one({"_id": ObjectId(campaign_id)})
    updated["_id"] = str(updated["_id"])
    return updated

@router.delete("/delete")
async def delete_campaign(
    campaign_id: str = Body(..., embed=True),
    current_user: dict = Depends(get_current_user)
):
    # Ensure campaign exists and belongs to user
    existing = await db.campaigns.find_one({"_id": ObjectId(campaign_id), "user_id": str(current_user["_id"])})
    if not existing:
        raise ResourceNotFoundException(message="Campaign not found")
    
    await db.campaigns.delete_one({"_id": ObjectId(campaign_id)})
    return {"status": "success", "message": "Campaign deleted"}

@router.post("/plan", response_model=CampaignPlanResponse)
async def plan_campaign(request: CampaignPlanRequest, current_user: dict = Depends(get_current_user)):
    # 1. Performance Optimization: Cache Check
    # Campaign plans are stateless based on input directives
    cache_key = {
        "business_type": request.business_type,
        "product_description": request.product_description,
        "target_audience": request.target_audience,
        "budget": request.budget
    }
    
    existing_plan = await db.campaign_plans.find_one(cache_key)
    if existing_plan:
        return CampaignPlanResponse(
            campaign_name=existing_plan["campaign_name"],
            strategy=existing_plan["strategy"],
            schedule=existing_plan["schedule"],
            recommended_platforms=existing_plan["recommended_platforms"],
            budget_allocation=existing_plan["budget_allocation"]
        )

    # 2. Proceed with AI Synthesis
    ai_result = await campaign_agent.plan_campaign(
        business_type=request.business_type,
        product_description=request.product_description,
        target_audience=request.target_audience,
        budget=request.budget
    )
    
    if not ai_result:
        raise AIAPIException(message="Failed to design campaign plan")
    
    # 3. Store in Cache for future resonance
    cache_data = cache_key.copy()
    cache_data.update(ai_result.model_dump())
    cache_data["created_at"] = datetime.utcnow()
    await db.campaign_plans.insert_one(cache_data)
        
    return ai_result

@router.post("/generate", response_model=CampaignResponse)
async def generate_campaign(request: CampaignRequest, current_user: dict = Depends(get_current_user)):
    # 1. Performance Optimization: Cache Check
    # We cache generated campaign architectures to avoid repeated neural synthesis
    cache_key = {
        "business_type": request.business_type,
        "target_audience": request.target_audience,
        "product_description": request.product_description,
        "budget": request.budget,
        "tone": request.tone
    }
    
    existing_gen = await db.generated_campaigns.find_one(cache_key)
    if existing_gen:
        return CampaignResponse(
            campaign_idea=existing_gen["campaign_idea"],
            marketing_strategy=existing_gen["marketing_strategy"],
            social_media_captions=existing_gen["social_media_captions"],
            promotion_plan=existing_gen["promotion_plan"],
            headline=existing_gen["headline"],
            description=existing_gen["description"]
        )

    # 2. Proceed with AI Generation
    ai_result = await campaign_agent.generate_campaign(
        business_type=request.business_type,
        audience=request.target_audience,
        description=request.product_description,
        budget=request.budget,
        tone=request.tone
    )
    
    if not ai_result:
        raise AIAPIException(message="Failed to generate campaign intelligence")
    
    # 3. Store in Cache and permanent record
    # ... (budget extraction logic)
    try:
        clean_budget = request.budget.replace('$', '').replace(',', '').strip()
        daily_budget = float(clean_budget)
    except:
        daily_budget = 0.0

    campaign_data = {
        "user_id": str(current_user["_id"]),
        "company_id": "AI-Arch",
        "campaign_name": ai_result.headline,
        "platform": "Multi-Channel",
        "daily_budget": daily_budget,
        "status": "active",
        **cache_key, # Store inputs for cache matching
        "campaign_idea": ai_result.campaign_idea,
        "marketing_strategy": ai_result.marketing_strategy,
        "social_media_captions": ai_result.social_media_captions,
        "promotion_plan": ai_result.promotion_plan,
        "headline": ai_result.headline,
        "description": ai_result.description,
        "created_at": datetime.utcnow()
    }
    
    # Save to both collections (generated_campaigns for cache, campaigns for management)
    await db.generated_campaigns.insert_one(campaign_data.copy())
    await db.campaigns.insert_one(campaign_data)
    
    return ai_result
