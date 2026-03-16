"""
NEXTAURA — Groq AI Client
Reusable service layer powered by Groq's lightning-fast inference.
Default model: llama3-70b-8192
"""

import json
import logging
from typing import Optional, Type, TypeVar
from pydantic import BaseModel
from groq import AsyncGroq, APIError, APIConnectionError, RateLimitError
from app.core.config import settings

logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)

class GroqService:
    """
    Singleton-style Groq AI service.
    Exposes:
      - generate_text(prompt)  → raw str response
      - generate_content(prompt, response_schema) → str | Pydantic model | None
    """

    def __init__(self):
        if not settings.GROQ_API_KEY:
            logger.warning(
                "GROQ_API_KEY is not set. All AI features will be disabled."
            )
            self.client = None
            return

        self.client = AsyncGroq(api_key=settings.GROQ_API_KEY)
        self.model = settings.GROQ_MODEL
        logger.info(f"GroqService initialized with model: {self.model}")

    # ------------------------------------------------------------------
    # Public helpers
    # ------------------------------------------------------------------

    async def generate_text(self, prompt: str) -> Optional[str]:
        """
        Simplest entry-point: send a prompt, get a clean text response.
        Used by endpoints that don't need structured JSON output.
        """
        return await self._call(prompt, expect_json=False)

    async def generate_content(
        self,
        prompt: str,
        response_schema: Optional[Type[T]] = None,
    ) -> Optional[T] | Optional[str]:
        """
        Full-featured call that mirrors the old Gemini interface.
        If response_schema is provided, attempts to parse the output into
        the given Pydantic model.
        """
        raw = await self._call(prompt, expect_json=response_schema is not None)

        if raw is None:
            return None

        if response_schema is None:
            return raw

        # Try to parse as JSON → Pydantic model
        try:
            text = raw.strip()
            # Strip markdown code-fences if the model included them
            if text.startswith("```json"):
                text = text.removeprefix("```json").removesuffix("```").strip()
            elif text.startswith("```"):
                text = text.removeprefix("```").removesuffix("```").strip()

            data = json.loads(text)
            return response_schema.model_validate(data)
        except Exception as exc:
            logger.error(f"Error parsing Groq JSON response: {exc}")
            logger.debug(f"Raw response was: {raw}")
            return None

    # ------------------------------------------------------------------
    # Internal
    # ------------------------------------------------------------------

    async def _call(self, prompt: str, expect_json: bool) -> Optional[str]:
        """
        Internal helper: executes the actual API request to Groq.
        """
        if not self.client:
            logger.error("GroqService is not initialized.")
            return None

        try:
            kwargs: dict = {
                "model": self.model,
                "messages": [{"role": "user", "content": prompt}],
                "temperature": 0.7,
                "max_tokens": 4096,
            }

            if expect_json:
                # Direct the model to explicitly return JSON.
                kwargs["messages"] = [
                    {
                        "role": "system",
                        "content": "You are a helpful assistant. You must output valid, parsable JSON without any markdown formatting or introductory text.",
                    },
                    {"role": "user", "content": prompt},
                ]
                kwargs["response_format"] = {"type": "json_object"}

            response = await self.client.chat.completions.create(**kwargs)
            return response.choices[0].message.content

        except RateLimitError as exc:
            logger.error(f"Groq Rate Limit Error: {exc}")
            return None
        except APIConnectionError as exc:
            logger.error(f"Groq Connection Error: {exc}")
            return None
        except APIError as exc:
            # Type error / server error mapping or unexpected code from Groq
            logger.error(f"Groq API error [{exc.status_code}]: {exc.message}")
            return None
        except Exception as exc:
            logger.error(f"Unexpected error calling Groq API: {exc}")
            return None


# Singleton instance used by all endpoints
groq_service = GroqService()
