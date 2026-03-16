import logging
from typing import List, Optional
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)


class ContentOption(BaseModel):
    headline: str
    caption: str
    hashtags: str


class ContentGenResponse(BaseModel):
    """
    Internal AI response schema.

    It mirrors the public ContentResponse model so that:
      - existing UI fields keep working (ad_copy, captions, hashtags)
      - the new option_1/2/3 contract is also satisfied.
    """

    ad_copy: str
    social_media_captions: List[str]
    hashtags: List[str]
    promotional_message: str

    option_1: ContentOption
    option_2: ContentOption
    option_3: ContentOption


class ContentAgent:
    """
    Agent responsible for generating high-quality marketing content via Groq.
    """

    async def generate_content(
        self,
        campaign_name: str,
        product: str,
        platform: str,
        company_name: Optional[str] = None,
    ) -> Optional[ContentGenResponse]:
        """
        Generate three marketing content options plus structured
        fields that the frontend already understands.
        """
        prompt = f"""
Role: Expert Marketing Copywriter for NEXTAURA.
Task: Generate three DISTINCT and high-converting marketing content options for the specified platform.

Context:
- Company: {company_name or campaign_name}
- Campaign / Offer: {campaign_name}
- Product / Service: {product}
- Target Platform: {platform}

Requirements:
1. Produce THREE CLEARLY DIFFERENT content options (Option 1, 2, and 3).
2. Each option MUST include:
   - headline: A punchy, platform-optimized hook.
   - caption: The main body text/copy.
   - hashtags: A string of relevant hashtags.
3. In addition to the options, generate the following for backward compatibility:
   - ad_copy: A long-form ad copy combining the best elements.
   - social_media_captions: A list of 3 short captions.
   - hashtags: A list of 5-10 hashtags.
   - promotional_message: A one-sentence value proposition.

Output strictly as JSON matching this structure:
{{
  "ad_copy": "<string>",
  "social_media_captions": ["<string>", "<string>", "<string>"],
  "hashtags": ["#tag1", "#tag2", "..."],
  "promotional_message": "<string>",
  "option_1": {{ "headline": "<string>", "caption": "<string>", "hashtags": "<string>" }},
  "option_2": {{ "headline": "<string>", "caption": "<string>", "hashtags": "<string>" }},
  "option_3": {{ "headline": "<string>", "caption": "<string>", "hashtags": "<string>" }}
}}
"""

        return await ai_router.generate_content(prompt, ContentGenResponse)


content_agent = ContentAgent()
