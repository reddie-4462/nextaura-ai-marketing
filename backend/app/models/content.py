from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


class ContentRequest(BaseModel):
    """
    Request model for the Auto Content Generator.

    Supports both the existing frontend payload and the new
    company_name / product_name / offer_details contract so that
    we don't break the current UI while adding the new API shape.
    """

    # Existing frontend fields (Content Studio panel)
    business_name: Optional[str] = None
    product_description: Optional[str] = None
    promotion_goal: Optional[str] = None

    # New contract fields requested for Auto Content Generator
    company_name: Optional[str] = None
    product_name: Optional[str] = None
    offer_details: Optional[str] = None

    # Shared field
    platform: str  # Instagram, Facebook, LinkedIn

    # Existing optional field used by UI (kept for compatibility)
    tone: Optional[str] = "professional"


class ContentOption(BaseModel):
    headline: str
    caption: str
    hashtags: str


class ContentResponse(BaseModel):
    """
    Response model returned to the frontend.

    It keeps the existing fields that the UI already consumes,
    and also exposes three explicit options for the new backend
    contract (option_1/2/3).
    """

    ad_copy: str
    social_media_captions: List[str]
    hashtags: List[str]
    promotional_message: str

    # New multi-option contract
    option_1: ContentOption
    option_2: ContentOption
    option_3: ContentOption


class ContentInDB(ContentResponse):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    business_name: str
    product_details: str
    promotion_message: str
    platform: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class PosterRequest(BaseModel):
    company_name: str
    product_name: str
    offer_details: str
    contact_number: str
    email: str
    logo_url: Optional[str] = None
    poster_color: str
    poster_style: str
    theme: Optional[str] = "modern"

class PosterResponse(BaseModel):
    poster_id: str
    company_name: str
    product_name: str
    offer_details: str
    poster_color: str
    poster_style: str
    image_url: str
    created_at: datetime

class PosterInDB(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    company_name: str
    product_name: str
    offer_details: str
    contact_number: str
    email: str
    poster_color: str
    poster_style: str
    image_url: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
