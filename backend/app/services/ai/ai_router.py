import logging
import asyncio
from typing import Any, Dict, Optional, Type, TypeVar
from pydantic import BaseModel
from app.services.ai.groq_client import groq_service

logger = logging.getLogger(__name__)
T = TypeVar("T", bound=BaseModel)

class AIRouter:
    """
    Centralized AI Router to handle calls to various providers.
    Currently defaults to Groq, but extensible for future providers.
    Handles retries and error logging.
    """

    async def generate_content(
        self,
        prompt: str,
        response_schema: Optional[Type[T]] = None,
        retries: int = 3,
        delay: float = 1.0
    ) -> Optional[T] | Optional[str]:
        """
        Unified method to generate content with retry logic.
        """
        for attempt in range(retries):
            try:
                result = await groq_service.generate_content(prompt, response_schema)
                if result:
                    return result
                
                logger.warning(f"AI Router attempt {attempt + 1} returned empty result. Retrying...")
            except Exception as e:
                logger.error(f"AI Router attempt {attempt + 1} failed: {str(e)}")
            
            if attempt < retries - 1:
                await asyncio.sleep(delay * (attempt + 1))  # Exponential backoff
        
        logger.error("AI Router failed after all retry attempts.")
        return None

    async def generate_text(
        self,
        prompt: str,
        retries: int = 3,
        delay: float = 1.0
    ) -> Optional[str]:
        """
        Unified method to generate raw text with retry logic.
        """
        for attempt in range(retries):
            try:
                result = await groq_service.generate_text(prompt)
                if result:
                    return result
                
                logger.warning(f"AI Router attempt {attempt + 1} returned empty text. Retrying...")
            except Exception as e:
                logger.error(f"AI Router attempt {attempt + 1} failed: {str(e)}")
            
            if attempt < retries - 1:
                await asyncio.sleep(delay * (attempt + 1))
        
        return None

ai_router = AIRouter()
