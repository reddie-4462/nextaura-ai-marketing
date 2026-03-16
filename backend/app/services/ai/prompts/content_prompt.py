from typing import List
from pydantic import BaseModel

class ContentResponse(BaseModel):
    ad_copy: str
    social_captions: List[str]
    marketing_taglines: List[str]
    poster_text: str

def get_content_prompt(business_name: str, product_details: str, promotion_message: str, platform: str, tone: str) -> str:
    return f"""Role: Expert Copywriter for NEXTAURA.
Task: Write high-converting marketing content.

Input parameters:
- Business: {business_name}
- Product: {product_details}
- Promo message: {promotion_message}
- Target platform: {platform}
- Tone: {tone}

Output strictly as JSON matching this structure:
{{
  "ad_copy": "<string>",
  "social_captions": ["<string>", "<string>", "<string>"],
  "marketing_taglines": ["<string>", "<string>", "<string>"],
  "poster_text": "<string>"
}}"""
