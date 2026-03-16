from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class CompetitorAnalysisRequest(BaseModel):
    competitor_name: str
    website: str

class CompetitorAnalysisResponse(BaseModel):
    pricing_strategy: str
    marketing_tactics: str
    customer_sentiment: str
    offer_patterns: str

class CompetitorAnalysisInDB(CompetitorAnalysisResponse):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    competitor_name: str
    website: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
