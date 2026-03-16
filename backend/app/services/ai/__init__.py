from .groq_client import groq_service
from .prompts.campaign_prompt import get_campaign_prompt, CampaignResponse
from .prompts.content_prompt import get_content_prompt, ContentResponse
from .prompts.competitor_prompt import get_competitor_prompt, CompetitorResponse
from .prompts.chat_prompt import get_chat_prompt, ChatResponse
from .prompts.feedback_prompt import get_feedback_prompt, FeedbackAnalysisResponse

# Alias so existing endpoint imports require zero changes
gemini_service = groq_service

__all__ = [
    "groq_service",
    "gemini_service",
    "get_campaign_prompt",
    "CampaignResponse",
    "get_content_prompt",
    "ContentResponse",
    "get_competitor_prompt",
    "CompetitorResponse",
    "get_chat_prompt",
    "ChatResponse",
    "get_feedback_prompt",
    "FeedbackAnalysisResponse",
]
