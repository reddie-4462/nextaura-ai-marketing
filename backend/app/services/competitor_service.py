from app.services.ai.groq_client import groq_service
from app.services.ai.prompts.competitor_prompt import get_competitor_prompt, CompetitorResponse
import json

class CompetitorService:
    @staticmethod
    async def analyze_competitor(competitor_name: str, industry: str, location: str) -> CompetitorResponse:
        prompt = get_competitor_prompt(
            competitor_name=competitor_name,
            industry=industry,
            location=location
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
            return CompetitorResponse.model_validate(data)
        except Exception as e:
            print(f"Error parsing competitor analysis: {e}")
            return None

competitor_service = CompetitorService()
