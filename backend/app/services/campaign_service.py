from app.services.ai.groq_client import groq_service
from app.services.ai.prompts.campaign_prompt import get_campaign_prompt, CampaignResponse
import json

class CampaignService:
    @staticmethod
    async def generate_campaign(business_type: str, audience: str, description: str, budget: str, tone: str) -> CampaignResponse:
        prompt = get_campaign_prompt(
            business_type=business_type,
            audience=audience,
            description=description,
            budget=budget,
            tone=tone
        )
        
        # Following user instruction to call generate_text specifically
        raw_response = groq_service.generate_text(prompt)
        
        if not raw_response:
            return None
            
        try:
            # Clean possible markdown fences
            text = raw_response.strip()
            if text.startswith("```json"):
                text = text.removeprefix("```json").removesuffix("```").strip()
            elif text.startswith("```"):
                text = text.removeprefix("```").removesuffix("```").strip()
                
            data = json.loads(text)
            return CampaignResponse.model_validate(data)
        except Exception as e:
            print(f"Error parsing campaign response: {e}")
            return None

campaign_service = CampaignService()
