import google.generativeai as genai
import json
import logging
from typing import Type, TypeVar, Optional
from pydantic import BaseModel
from app.core.config import settings

# Set up logging
logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)

class GeminiService:
    def __init__(self):
        if not settings.GEMINI_API_KEY:
            logger.warning("GEMINI_API_KEY is not set. Gemini features will be disabled.")
            self.model = None
            return
        
        genai.configure(api_key=settings.GEMINI_API_KEY)
        # Using gemini-1.5-flash for speed and cost-effectiveness, or gemini-1.5-pro for complex tasks
        self.model = genai.GenerativeModel("gemini-1.5-flash")

    async def generate_content(
        self, 
        prompt: str, 
        response_schema: Optional[Type[T]] = None
    ) -> Optional[T]:
        """
        Generates content from Gemini and optionally parses it into a Pydantic model.
        """
        if not self.model:
            logger.error("Gemini client is not initialized.")
            return None

        try:
            generation_config = {}
            if response_schema:
                generation_config = {
                    "response_mime_type": "application/json",
                    # "response_schema": response_schema.model_json_schema() # Gemini 1.5 supports this but let's stick to base JSON for compatibility
                }

            response = await self.model.generate_content_async(
                prompt,
                generation_config=generation_config
            )

            # Log token usage
            usage = response.usage_metadata
            logger.info(
                f"Gemini Token Usage - Prompt: {usage.prompt_token_count}, "
                f"Candidates: {usage.candidates_token_count}, Total: {usage.total_token_count}"
            )

            if response_schema:
                try:
                    # Clean the response text if Gemini adds markdown blocks
                    text = response.text.strip()
                    if text.startswith("```json"):
                        text = text[7:-3].strip()
                    elif text.startswith("```"):
                        text = text[3:-3].strip()
                    
                    data = json.loads(text)
                    return response_schema.model_validate(data)
                except Exception as e:
                    logger.error(f"Error parsing Gemini JSON response: {str(e)}")
                    logger.debug(f"Raw response: {response.text}")
                    return None
            
            return response.text

        except Exception as e:
            logger.error(f"Error calling Gemini API: {str(e)}")
            return None

gemini_service = GeminiService()
