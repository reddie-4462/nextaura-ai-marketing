import logging
from typing import List, Optional
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)

class CampaignPlanResponse(BaseModel):
    campaign_name: str
    strategy: str
    schedule: List[str]
    recommended_platforms: List[str]
    budget_allocation: dict

class CampaignResponse(BaseModel):
    campaign_idea: str
    marketing_strategy: str
    social_media_captions: List[str]
    promotion_plan: str
    headline: str
    description: str

class CampaignAgent:
    """
    Agent responsible for end-to-end campaign planning and asset generation.
    """
    
    async def generate_campaign(
        self,
        business_type: str,
        audience: str,
        description: str,
        budget: str,
        tone: str
    ) -> Optional[CampaignResponse]:
        prompt = f"""
        Role: Senior Branding Architect for NEXTAURA.
        Task: Create a full marketing campaign "payload".

        Context:
        - Business: {business_type}
        - Description: {description}
        - Audience: {audience}
        - Budget: {budget}
        - Tone: {tone}

        Requirements:
        1. A creative campaign idea.
        2. A multi-channel marketing strategy.
        3. 3 viral-ready social media captions.
        4. A structured promotion plan.
        5. A high-converting headline.
        6. A compelling long-form description.

        Output strictly as JSON:
        {{
          "campaign_idea": "<string>",
          "marketing_strategy": "<string>",
          "social_media_captions": ["<cap1>", "<cap2>", "<cap3>"],
          "promotion_plan": "<string>",
          "headline": "<string>",
          "description": "<string>"
        }}
        """
        return await ai_router.generate_content(prompt, CampaignResponse)
    
    async def plan_campaign(
        self, 
        business_type: str, 
        product_description: str, 
        target_audience: str, 
        budget: str
    ) -> Optional[CampaignPlanResponse]:
        prompt = f"""
        Role: Senior Marketing Campaign Strategist for NEXTAURA.
        Task: Design a complete marketing campaign plan.

        Input context:
        - Business Category: {business_type}
        - Product/Service: {product_description}
        - Target Demographic: {target_audience}
        - Total Budget: {budget}

        Requirements:
        1. Create a memorable campaign name.
        2. Define a high-level marketing strategy.
        3. Provide a 4-week execution schedule.
        4. Recommend specific social media or digital platforms.
        5. Suggest how to divide the budget (in percentages).

        Output strictly as JSON matching this structure:
        {{
          "campaign_name": "<string>",
          "strategy": "<string>",
          "schedule": ["Week 1: <action>", "Week 2: <action>", "Week 3: <action>", "Week 4: <action>"],
          "recommended_platforms": ["<platform1>", "<platform2>"],
          "budget_allocation": {{
            "Platform Ads": "40%",
            "Content Creation": "30%",
            "Influencers": "20%",
            "Miscellaneous": "10%"
          }}
        }}
        """
        
        return await ai_router.generate_content(prompt, CampaignPlanResponse)

campaign_agent = CampaignAgent()
