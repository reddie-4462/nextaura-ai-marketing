from pydantic import BaseModel, Field, field_validator
from typing import Optional, List, Literal
from datetime import datetime
from bson import ObjectId

class Campaign(BaseModel):
    campaign_id: Optional[str] = Field(None, alias="_id")
    company_id: Optional[str] = "AI-Arch"
    campaign_name: Optional[str] = "Untitled Campaign"
    platform: Optional[str] = "Multi-Channel"
    daily_budget: float = Field(default=0.0, ge=0)
    start_date: datetime = Field(default_factory=datetime.utcnow)
    status: Literal["active", "paused", "completed"] = "active"

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class CampaignCreate(BaseModel):
    company_id: str = Field(..., min_length=1)
    campaign_name: str = Field(..., min_length=1)
    platform: str = Field(..., min_length=1)
    daily_budget: float = Field(..., gt=0)
    start_date: Optional[datetime] = None
    status: Optional[Literal["active", "paused", "completed"]] = "active"

class CampaignUpdate(BaseModel):
    campaign_name: Optional[str] = Field(None, min_length=1)
    platform: Optional[str] = Field(None, min_length=1)
    daily_budget: Optional[float] = Field(None, gt=0)
    start_date: Optional[datetime] = None
    status: Optional[Literal["active", "paused", "completed"]] = None

class CampaignRequest(BaseModel):
    business_type: str
    target_audience: str
    product_description: str
    budget: str
    tone: Optional[str] = "professional"

class CampaignPlanRequest(BaseModel):
    business_type: str
    product_description: str
    target_audience: str
    budget: str

class CampaignResponse(BaseModel):
    campaign_idea: str
    marketing_strategy: str
    social_media_captions: List[str]
    promotion_plan: str
    headline: str
    description: str

class CampaignPlanResponse(BaseModel):
    campaign_name: str
    strategy: str
    schedule: List[str]
    recommended_platforms: List[str]
    budget_allocation: dict

class CampaignInDB(CampaignResponse):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    business_type: str
    target_audience: str
    product_description: str
    budget: str
    tone: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
