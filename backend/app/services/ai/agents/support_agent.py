import logging
from typing import List, Optional, Dict
from pydantic import BaseModel
from app.services.ai.ai_router import ai_router

logger = logging.getLogger(__name__)

class SupportResponse(BaseModel):
    reply: str
    topic: str  # Topic classification
    sentiment: str  # "positive", "neutral", "negative"
    is_complaint: bool  # True if user is complaining
    suggested_faqs: List[str]
    confidence_score: float

class SupportAgent:
    """
    Agent responsible for AI-powered customer support with context awareness, topic classification, and sentiment analysis.
    """
    
    async def get_response(
        self, 
        user_message: str, 
        history: List[Dict[str, str]]
    ) -> Optional[SupportResponse]:
        history_context = ""
        if history:
            history_context = "Conversation history:\n" + "\n".join([f"{m['role'].capitalize()}: {m['content']}" for m in history])

        prompt = f"""
        Role: NEXTAURA AI Support Agent.
        Personality: Professional, proactive, and knowledgeable.

        Task: Assist users and analyze the nature of the conversation.
        
        {history_context}

        User message: {user_message}

        Context:
        NEXTAURA is an AI-powered marketing automation platform. 

        Requirements:
        1. Answer based on history and current message.
        2. Classify topic: delivery, pricing, product_info, refund, general.
        3. Detect sentiment: positive, neutral, negative.
        4. Identify if this is a complaint: true or false.
        5. Provide suggested follow-up questions.
        6. Confidence score (0.0 to 1.0).

        Output strictly as JSON:
        {{
          "reply": "<string>",
          "topic": "<string>",
          "sentiment": "<string: positive|neutral|negative>",
          "is_complaint": <boolean>,
          "suggested_faqs": ["<short question>"],
          "confidence_score": <float>
        }}
        """
        
        return await ai_router.generate_content(prompt, SupportResponse)

support_agent = SupportAgent()
