from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class FeedbackRequest(BaseModel):
    customer_name: str
    feedback_text: str  # Renamed from content
    rating: int = Field(..., ge=1, le=5)
    campaign_id: Optional[str] = None

class FeedbackResponse(BaseModel):
    id: str
    customer_name: str
    feedback_text: str  # Renamed from content
    rating: int
    sentiment: str  # positive, neutral, negative (lowercased)
    urgency: str    # High, Medium, Low
    status: str     # New, In Progress, Resolved
    ai_summary: Optional[str] = None
    created_at: datetime

class FeedbackSummary(BaseModel):
    average_rating: float
    total_feedback: int
    sentiment_distribution: dict # {"Positive": 10, "Neutral": 5, "Negative": 2}
    urgent_count: int
