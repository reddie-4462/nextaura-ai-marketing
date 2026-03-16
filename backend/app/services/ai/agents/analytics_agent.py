import logging
from typing import List, Optional
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)

class AnalyticsSummaryResponse(BaseModel):
    summary: str
    key_insights: List[str]
    optimization_tips: List[str]
    predicted_trend: str

class AnalyticsAgent:
    """
    Agent responsible for interpreting marketing data and generating performance reports.
    """
    
    async def generate_report(
        self, 
        metrics: dict, 
        chart_data: dict
    ) -> Optional[AnalyticsSummaryResponse]:
        prompt = f"""
        Role: Senior Marketing Data Scientist for NEXTAURA.
        Task: Analyze raw marketing metrics and generate a strategic performance summary.

        Input Data:
        - Global Metrics: {metrics}
        - Distribution Data: {chart_data}

        Requirements:
        1. Summarize the overall performance in 2-3 sentences.
        2. Identify 3 critical key insights from the data.
        3. Provide 3 actionable optimization tips to improve ROI and engagement.
        4. Predict the likely trend for the next quarter based on these numbers.

        Output strictly as JSON matching this structure:
        {{
          "summary": "<string>",
          "key_insights": ["<insight1>", "<insight2>", "<insight3>"],
          "optimization_tips": ["<tip1>", "<tip2>", "<tip3>"],
          "predicted_trend": "<string>"
        }}
        """
        
        return await ai_router.generate_content(prompt, AnalyticsSummaryResponse)

analytics_agent = AnalyticsAgent()
