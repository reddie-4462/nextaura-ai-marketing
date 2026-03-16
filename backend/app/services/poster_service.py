import os
import uuid
import httpx
import replicate
import random
from PIL import Image, ImageDraw, ImageFont
from typing import Optional, List
from app.services.ai.agents.poster_agent import PosterContent
from app.core.config import settings

class PosterService:
    def __init__(self):
        self.static_dir = os.path.join(os.getcwd(), "static", "posters")
        os.makedirs(self.static_dir, exist_ok=True)
        
        # Try to find a font
        self.font_path = self._find_font()
        
        # Initialize Replicate client
        self.replicate_token = os.getenv("REPLICATE_API_TOKEN")

    def _find_font(self) -> str:
        # Common font paths
        paths = [
            "C:\\Windows\\Fonts\\arial.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/TTF/arial.ttf"
        ]
        for p in paths:
            if os.path.exists(p):
                return p
        return "" # Will fallback to default font

    async def generate_sdxl_poster(self, prompt: str) -> Optional[str]:
        """
        Generate a high-fidelity image using SDXL via Replicate.
        """
        if not self.replicate_token:
            print("REPLICATE_API_TOKEN not found in environment. Falling back to Pillow.")
            return None
            
        try:
            # Generate a random seed to ensure diversity
            seed = random.randint(0, 2**32 - 1)
            
            # Using SDXL on Replicate
            output = replicate.run(
                "stability-ai/sdxl:7762fd07cf21833775394e59ee147dd3a28c8d37121b9258ce8518ce7a4d347d",
                input={
                    "prompt": prompt,
                    "width": 768,
                    "height": 1024,
                    "refine": "expert_ensemble_refiner",
                    "apply_watermark": False,
                    "num_inference_steps": 50,
                    "seed": seed
                }
            )
            
            if output and len(output) > 0:
                image_url = output[0]
                # Download and save locally to ensure persistence
                return await self._download_and_save_locally(image_url)
            return None
        except Exception as e:
            print(f"SDXL generation failed: {e}")
            return None

    async def _download_and_save_locally(self, url: str) -> str:
        """
        Download remote AI image and save to local static directory.
        """
        file_name = f"poster_ai_{uuid.uuid4().hex}.png"
        file_path = os.path.join(self.static_dir, file_name)
        
        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, timeout=30.0)
                if response.status_code == 200:
                    with open(file_path, "wb") as f:
                        f.write(response.content)
                    return f"/static/posters/{file_name}"
            except Exception as e:
                print(f"Failed to download AI image: {e}")
        return url # Fallback to remote URL if local save fails

    def _wrap_text(self, text: str, font: ImageFont.FreeTypeFont, max_width: int, draw: ImageDraw.ImageDraw) -> List[str]:
        """
        Intelligent text wrapping based on actual font width.
        """
        words = text.split()
        lines = []
        current_line = []
        
        for word in words:
            test_line = " ".join(current_line + [word])
            # Use textlength for accurate measurement
            w = draw.textlength(test_line, font=font) if hasattr(draw, 'textlength') else (len(test_line) * 10)
            
            if w <= max_width:
                current_line.append(word)
            else:
                if current_line:
                    lines.append(" ".join(current_line))
                current_line = [word]
        
        if current_line:
            lines.append(" ".join(current_line))
            
        return lines

    def generate_poster_image(
        self, 
        content: PosterContent, 
        company_name: str, 
        contact_number: str, 
        email: str,
        poster_color: str = "Red",
        theme: str = "modern"
    ) -> str:
        # Canvas settings
        width, height = 800, 1200
        
        # Map color names to RGB
        color_map = {
            "Red": (239, 68, 68),
            "Blue": (59, 130, 246),
            "Green": (34, 197, 94),
            "Purple": (168, 85, 247),
            "Orange": (249, 115, 22),
        }
        
        # Handle custom hex colors
        if poster_color.startswith("#"):
            try:
                hex_val = poster_color.lstrip('#')
                accent_color = tuple(int(hex_val[i:i+2], 16) for i in (0, 2, 4))
            except:
                accent_color = (239, 68, 68)
        else:
            accent_color = color_map.get(poster_color, (239, 68, 68))

        # Background logic
        if theme == "modern":
            bg_color = (15, 23, 42) # Dark Slate
            text_color = (255, 255, 255)
            secondary_text = (148, 163, 184) # Light Slate
        else:
            bg_color = (255, 255, 255)
            text_color = (15, 23, 42)
            secondary_text = (71, 85, 105)
        
        image = Image.new("RGB", (width, height), color=bg_color)
        draw = ImageDraw.Draw(image)
        
        # Add a subtle gradient or accent at the top
        draw.rectangle([0, 0, width, 10], fill=accent_color)
        
        try:
            headline_font = ImageFont.truetype(self.font_path, 70) if self.font_path else ImageFont.load_default()
            tagline_font = ImageFont.truetype(self.font_path, 45) if self.font_path else ImageFont.load_default()
            body_font = ImageFont.truetype(self.font_path, 35) if self.font_path else ImageFont.load_default()
            footer_font = ImageFont.truetype(self.font_path, 25) if self.font_path else ImageFont.load_default()
        except:
            headline_font = tagline_font = body_font = footer_font = ImageFont.load_default()

        # Headline (wrapped)
        headline_lines = self._wrap_text(content.headline.upper(), headline_font, width - 120, draw)
        curr_y = 200
        for line in headline_lines:
            if self.font_path:
                draw.text((width/2, curr_y), line, fill=accent_color, font=headline_font, anchor="mm")
            else:
                w = draw.textlength(line, font=headline_font) if hasattr(draw, 'textlength') else 100
                draw.text(((width - w)/2, curr_y), line, fill=accent_color, font=headline_font)
            curr_y += 85
        
        # Tagline (wrapped)
        tagline_lines = self._wrap_text(content.tagline, tagline_font, width - 180, draw)
        curr_y += 30
        for line in tagline_lines:
            if self.font_path:
                draw.text((width/2, curr_y), line, fill=text_color, font=tagline_font, anchor="mm")
            else:
                w = draw.textlength(line, font=tagline_font) if hasattr(draw, 'textlength') else 100
                draw.text(((width - w)/2, curr_y), line, fill=text_color, font=tagline_font)
            curr_y += 60
        
        # Divider with accent color
        curr_y += 50
        draw.line([(width/4, curr_y), (3*width/4, curr_y)], fill=accent_color, width=4)
        
        # Promotional Message (Improved wrapping)
        curr_y += 100
        promo_lines = self._wrap_text(content.promotional_message, body_font, width - 240, draw)
        for line in promo_lines:
            if self.font_path:
                draw.text((width/2, curr_y), line, fill=secondary_text, font=body_font, anchor="mm")
            else:
                w = draw.textlength(line, font=body_font) if hasattr(draw, 'textlength') else 100
                draw.text(((width - w)/2, curr_y), line, fill=secondary_text, font=body_font)
            curr_y += 50

        # Footer Area
        footer_y = height - 250
        draw.rectangle([(0, footer_y), (width, height)], fill=(0, 0, 0, 40) if theme == "modern" else (241, 245, 249))
        
        # Company Name (Footer)
        if self.font_path:
            draw.text((width/2, footer_y + 70), company_name, fill=accent_color, font=tagline_font, anchor="mm")
        else:
            w = draw.textlength(company_name, font=tagline_font) if hasattr(draw, 'textlength') else 100
            draw.text(((width - w)/2, footer_y + 70), company_name, fill=accent_color, font=tagline_font)
        
        # Contact Info
        contact_text = f"CALL: {contact_number}  •  EMAIL: {email.lower()}"
        if self.font_path:
            draw.text((width/2, footer_y + 140), contact_text, fill=text_color, font=footer_font, anchor="mm")
        else:
            w = draw.textlength(contact_text, font=footer_font) if hasattr(draw, 'textlength') else 100
            draw.text(((width - w)/2, footer_y + 140), contact_text, fill=text_color, font=footer_font)

        # Brand Tagline or Website placeholder
        website_text = f"WWW.{company_name.replace(' ', '').upper()}.COM"
        if self.font_path:
            draw.text((width/2, footer_y + 190), website_text, fill=secondary_text, font=footer_font, anchor="mm")

        # Save image
        file_name = f"poster_{uuid.uuid4().hex}.png"
        file_path = os.path.join(self.static_dir, file_name)
        image.save(file_path)
        
        # Return URL (assumes static files are served at /static)
        return f"/static/posters/{file_name}"

    def delete_poster(self, image_url: str) -> bool:
        """
        Delete a poster image file from local storage.
        """
        if not image_url:
            return False
            
        try:
            # image_url is like /static/posters/poster_...png
            file_name = image_url.split("/")[-1]
            file_path = os.path.join(self.static_dir, file_name)
            
            if os.path.exists(file_path):
                os.remove(file_path)
                return True
        except Exception as e:
            print(f"Failed to delete poster file: {e}")
            
        return False

poster_service = PosterService()
