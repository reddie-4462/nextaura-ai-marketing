from typing import List, Optional
from pydantic import BaseModel

class CampaignResponse(BaseModel):
    campaign_idea: str
    marketing_strategy: str
    social_media_captions: List[str]
    promotion_plan: str
    headline: str
    description: str

def get_campaign_prompt(business_type: str, audience: str, description: str, budget: str, tone: str) -> str:
    return f"""Role: Senior Marketing Architect for NEXTAURA.
Task: Create a marketing campaign plan.

Input parameters:
- Business: {business_type}
- Audience: {audience}
- Details: {description}
- Budget: {budget}
- Tone: {tone}

Output strictly as JSON matching this structure:
{{
  "campaign_idea": "<string>",
  "marketing_strategy": "<string>",
  "social_media_captions": ["<string>", "<string>", "<string>"],
  "promotion_plan": "<string>",
  "headline": "<string>",
  "description": "<string>"
}}"""
