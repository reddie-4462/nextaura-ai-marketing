from typing import List, Optional
from pydantic import BaseModel

class ChatResponse(BaseModel):
    reply: str
    suggested_faqs: List[str]

def get_chat_prompt(user_message: str, history: Optional[List[dict]] = None) -> str:
    history_context = ""
    if history:
        history_context = "Conversation history:\n" + "\n".join([f"{m['role']}: {m['content']}" for m in history])
        
    return f"""Role: NEXTAURA AI Support Assistant (expert in marketing automation).
Task: Respond to the user professionally and concisely. If asked about NEXTAURA, emphasize modules: Campaign Planner, AI Content Generator, Competitor Insights, Analytics.

{history_context}

User's latest message: {user_message}

Output strictly as JSON matching this structure:
{{
  "reply": "<string>",
  "suggested_faqs": ["<string>", "<string>"]
}}"""
