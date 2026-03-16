from app.services.ai.groq_client import groq_service
from app.services.ai.prompts.content_prompt import get_content_prompt, ContentResponse
import json

class ContentService:
    @staticmethod
    async def generate_content(business_name: str, product_description: str, promotion_goal: str, platform: str, tone: str) -> ContentResponse:
        prompt = get_content_prompt(
            business_name=business_name,
            product_details=product_description,
            promotion_message=promotion_goal,
            platform=platform,
            tone=tone
        )
        
        # Following user instruction to call generate_text
        raw_response = groq_service.generate_text(prompt)
        
        if not raw_response:
            return None
            
        try:
            text = raw_response.strip()
            if text.startswith("```json"):
                text = text.removeprefix("```json").removesuffix("```").strip()
            elif text.startswith("```"):
                text = text.removeprefix("```").removesuffix("```").strip()
                
            data = json.loads(text)
            return ContentResponse.model_validate(data)
        except Exception as e:
            print(f"Error parsing content response: {e}")
            return None

content_service = ContentService()
