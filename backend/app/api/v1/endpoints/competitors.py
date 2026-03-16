from fastapi import APIRouter, Depends
from app.models.competitor import CompetitorAnalysisRequest, CompetitorAnalysisResponse, CompetitorAnalysisInDB
from app.api.v1.endpoints.auth import get_current_user
from app.services.ai.agents.competitor_agent import competitor_agent
from app.db.mongodb import db
from app.core.exceptions import AIAPIException
from datetime import datetime

router = APIRouter()

@router.post("/analyze", response_model=CompetitorAnalysisResponse)
async def analyze_competitor(request: CompetitorAnalysisRequest, current_user: dict = Depends(get_current_user)):
    # 1. Check Cache (Database)
    # We check if this competitor has been analyzed before (by any user, or just this one? 
    # Let's check globally to save AI costs, but return it for this user's context)
    existing_analysis = await db.competitor_analyses.find_one({
        "competitor_name": request.competitor_name,
        "website": request.website
    })
    
    if existing_analysis:
        # Return the cached result (mapping DB fields if they were different, but we'll align them now)
        return CompetitorAnalysisResponse(
            pricing_strategy=existing_analysis.get("pricing_strategy", ""),
            marketing_tactics=existing_analysis.get("marketing_tactics", ""),
            customer_sentiment=existing_analysis.get("customer_sentiment", ""),
            offer_patterns=existing_analysis.get("offer_patterns", "")
        )

    # 2. Perform AI Analysis if not in cache
    ai_result = await competitor_agent.analyze_competitor(
        competitor_name=request.competitor_name,
        website=request.website
    )
    
    if not ai_result:
        raise AIAPIException(message="Failed to generate competitor intelligence")
    
    # 3. Store in DB
    analysis_data = {
        "user_id": str(current_user["_id"]),
        "competitor_name": request.competitor_name,
        "website": request.website,
        "pricing_strategy": ai_result.pricing_strategy,
        "marketing_tactics": ai_result.marketing_tactics,
        "customer_sentiment": ai_result.customer_sentiment,
        "offer_patterns": ai_result.offer_patterns,
        "created_at": datetime.utcnow()
    }
    
    await db.competitor_analyses.insert_one(analysis_data)
    return ai_result

@router.get("/history", response_model=list[dict])
async def get_analysis_history(current_user: dict = Depends(get_current_user)):
    history = await db.competitor_analyses.find({"user_id": str(current_user["_id"])}).to_list(100)
    for h in history:
        h["_id"] = str(h["_id"])
    return history
