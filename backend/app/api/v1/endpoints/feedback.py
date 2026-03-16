from fastapi import APIRouter, Depends
from app.api.v1.endpoints.auth import get_current_user
from app.services.ai.agents.feedback_agent import feedback_agent, FeedbackAnalysisResponse as AIFeedbackResponse
from app.db.mongodb import db
from app.core.exceptions import AIAPIException
from datetime import datetime
from app.models.feedback import FeedbackRequest, FeedbackResponse
from typing import Optional

router = APIRouter()

@router.post("/", response_model=FeedbackResponse)
async def collect_feedback(request: FeedbackRequest, current_user: dict = Depends(get_current_user)):
    # AI Analysis using the specialized Feedback Agent
    ai_analysis = await feedback_agent.analyze_feedback(request.feedback_text)
    
    # Default values if AI analysis fails
    sentiment = "neutral"
    urgency = "Medium"
    ai_summary = "No summary available."
    
    if ai_analysis:
        sentiment = ai_analysis.sentiment.lower()
        urgency = ai_analysis.urgency
        ai_summary = ai_analysis.ai_summary

    feedback_data = {
        "user_id": str(current_user["_id"]),
        "customer_name": request.customer_name,
        "rating": request.rating,
        "feedback_text": request.feedback_text,
        "campaign_id": request.campaign_id,
        "sentiment": sentiment,
        "urgency": urgency,
        "status": "New",
        "ai_summary": ai_summary,
        "created_at": datetime.utcnow()
    }
    
    result = await db.feedback.insert_one(feedback_data)
    feedback_data["id"] = str(result.inserted_id)
    return feedback_data

@router.get("/", response_model=list[FeedbackResponse])
async def list_feedback(
    current_user: dict = Depends(get_current_user),
    status: Optional[str] = None,
    sentiment: Optional[str] = None,
    urgency: Optional[str] = None
):
    query = {"user_id": str(current_user["_id"])}
    if status: query["status"] = status
    if sentiment: query["sentiment"] = sentiment
    if urgency: query["urgency"] = urgency
    
    feedback_cursor = db.feedback.find(query).sort("created_at", -1)
    feedback_list = await feedback_cursor.to_list(100)
    for f in feedback_list:
        f["id"] = str(f["_id"])
    return feedback_list

@router.get("/summary")
async def get_feedback_summary(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    cursor = db.feedback.find({"user_id": user_id})
    feedback_list = await cursor.to_list(1000)
    
    if not feedback_list:
        return {
            "average_rating": 0,
            "total_feedback": 0,
            "sentiment_distribution": {"positive": 0, "neutral": 0, "negative": 0},
            "urgent_count": 0
        }
    
    total = len(feedback_list)
    avg_rating = sum(f["rating"] for f in feedback_list) / total
    
    dist = {"positive": 0, "neutral": 0, "negative": 0}
    urgent_count = 0
    for f in feedback_list:
        s = f.get("sentiment", "neutral").lower()
        dist[s] = dist.get(s, 0) + 1
        if f.get("urgency") == "High":
            urgent_count += 1
        
    return {
        "average_rating": round(avg_rating, 1),
        "total_feedback": total,
        "sentiment_distribution": dist,
        "urgent_count": urgent_count
    }
