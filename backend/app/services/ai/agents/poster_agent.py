import logging
from typing import Optional
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)

class PosterContent(BaseModel):
    headline: str
    tagline: str
    promotional_message: str
    design_theme_suggestions: str
    layout_instructions: str

class PosterAgent:
    """
    Agent responsible for generating high-quality poster content via Groq.
    """

    async def generate_poster_content(
        self,
        company_name: str,
        product_name: str,
        offer_details: str,
        poster_color: str = "Red",
        poster_style: str = "Modern",
        theme: str = "modern"
    ) -> Optional[PosterContent]:
        """
        Generate poster content based on user inputs.
        """
        prompt = f"""
Role: Expert Graphic Designer and Marketing Strategist for NEXTAURA.
Task: Generate a high-fidelity marketing poster concept.

Context:
- Company Name: {company_name}
- Product Name: {product_name}
- Offer Details: {offer_details}
- Preferred Theme: {theme}
- Poster Style: {poster_style}
- Color Theme: {poster_color}

Requirements:
1. Generate a punchy, high-converting headline. Ensure it's unique and creative.
2. Generate a memorable tagline that resonates with the brand.
3. Generate a compelling promotional message summarizing the offer.
4. Provide design theme suggestions (colors, fonts, mood) aligned with {poster_color} and {poster_style} style.
5. Provide layout instructions for a server-side image renderer.
6. VARIETY: If you have generated for this product before, try a different angle (e.g., emotional, logical, FOMO, etc.)

Output strictly as JSON matching this structure:
{{
  "headline": "<string>",
  "tagline": "<string>",
  "promotional_message": "<string>",
  "design_theme_suggestions": "<string>",
  "layout_instructions": "<string>"
}}
"""

        return await ai_router.generate_content(prompt, PosterContent)

    def build_image_gen_prompt(
        self,
        company_name: str,
        product_name: str,
        offer_details: str,
        poster_color: str,
        poster_style: str
    ) -> str:
        """
        Build a high-quality, diverse prompt for an image generation model (SDXL).
        """
        # Inject style-specific descriptors to ensure diversity
        style_descriptors = {
            "Minimal": "clean lines, whitespace, simple geometric shapes, understated elegance, high-end minimalism",
            "Modern": "sleek, contemporary design, bold typography, glassmorphism elements, futuristic vibes",
            "Bold": "high contrast, vibrant saturated colors, massive impact typography, energetic composition",
            "Festival": "vibrant, celebratory, decorative elements, warm glowing lights, dynamic energy",
            "Corporate": "professional, trustworthy, structured layout, clean corporate blue and grey tones, sharp photography"
        }
        
        style_info = style_descriptors.get(poster_style, "professional marketing design")
        
        # Color emphasis
        color_instruction = f"The visual theme MUST be dominated by {poster_color} with harmonic gradients and professional color theory."
        
        return f"A high-fidelity commercial advertising poster. " \
               f"Subject: {product_name} by {company_name}. " \
               f"Offer Details: {offer_details}. " \
               f"Style: {poster_style} ({style_info}). " \
               f"Color Palette: {color_instruction}. " \
               f"Composition: Professional graphic design, bold marketing typography, attractive product placement, " \
               f"8k resolution, cinematic lighting, sharp focus, masterwork, award-winning advertising photography."

poster_agent = PosterAgent()
