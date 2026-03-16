import logging
from typing import List, Optional
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)

class FeedbackAnalysisResponse(BaseModel):
    sentiment: str  # positive, neutral, negative
    urgency: str    # High, Medium, Low
    ai_summary: str
    key_takeaways: List[str]

class FeedbackAgent:
    """
    Agent responsible for analyzing customer feedback and extracting sentiment/urgency.
    """
    
    async def analyze_feedback(
        self, 
        content: str
    ) -> Optional[FeedbackAnalysisResponse]:
        prompt = f"""
        Role: Senior Customer Resonance Analyst for NEXTAURA.
        Task: Analyze a piece of customer feedback and provide a structured assessment.

        Feedback Content:
        "{content}"

        Requirements:
        1. Determine the overall sentiment (positive, neutral, negative). Use lowercase.
        2. Assess urgency (High, Medium, Low). High for complaints or critical bugs.
        3. Write a concise 1-sentence AI summary of the feedback.
        4. List 2-3 key technical or strategic takeaways.

        Output strictly as JSON:
        {{
          "sentiment": "positive | neutral | negative",
          "urgency": "High | Medium | Low",
          "ai_summary": "<string>",
          "key_takeaways": ["<takeaway1>", "<takeaway2>"]
        }}
        """
        
        return await ai_router.generate_content(prompt, FeedbackAnalysisResponse)

feedback_agent = FeedbackAgent()
