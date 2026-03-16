from typing import List
from pydantic import BaseModel

class CompetitorResponse(BaseModel):
    marketing_strategy: str
    content_style_insights: str
    campaign_ideas: List[str]
    outperform_suggestions: List[str]

def get_competitor_prompt(competitor_name: str, industry: str, location: str) -> str:
    return f"""Role: Strategic Business Analyst for NEXTAURA.
Task: Analyze competitor and provide actionable strategies.

Input parameters:
- Competitor: {competitor_name}
- Industry: {industry}
- Location: {location}

Output strictly as JSON matching this structure:
{{
  "marketing_strategy": "<string>",
  "content_style_insights": "<string>",
  "campaign_ideas": ["<string>", "<string>", "<string>"],
  "outperform_suggestions": ["<string>", "<string>", "<string>"]
}}"""
