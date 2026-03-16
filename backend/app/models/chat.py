from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str
    topic: Optional[str] = None  # Added for topic classification
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ChatRequest(BaseModel):
    message: str
    company_id: Optional[str] = "general" # Default to general if not provided
    history: Optional[List[ChatMessage]] = []

class ChatResponse(BaseModel):
    reply: str
    topic: str  # Added for topic classification
    sentiment: Optional[str] = "neutral" # Added for escalation
    is_complaint: Optional[bool] = False # Added for escalation
    suggested_faqs: Optional[List[str]] = []

class ChatSessionInDB(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    company_id: str # Saved per company
    messages: List[ChatMessage]
    priority: str = "low"  # "low", "medium", "high"
    status: str = "open"   # "open", "in_progress", "resolved", "escalated"
    escalated: bool = False
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
