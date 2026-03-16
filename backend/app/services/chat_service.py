from app.services.ai.groq_client import groq_service
from app.services.ai.prompts.chat_prompt import get_chat_prompt, ChatResponse
import json
from typing import List

class ChatService:
    @staticmethod
    async def get_chat_response(message: str, history: List[dict]) -> ChatResponse:
        prompt = get_chat_prompt(
            user_message=message,
            history=history
        )
        
        # Following user instruction to call generate_text
        raw_response = groq_service.generate_text(prompt)
        
        if not raw_response:
            return None
            
        try:
            text = raw_response.strip()
            if text.startswith("```json"):
                text = text.removeprefix("```json").removesuffix("```").strip()
            elif text.startswith("```"):
                text = text.removeprefix("```").removesuffix("```").strip()
                
            data = json.loads(text)
            return ChatResponse.model_validate(data)
        except Exception as e:
            print(f"Error parsing chat response: {e}")
            return None

chat_service = ChatService()
