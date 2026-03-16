from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class MessageRequest(BaseModel):
    message: str

class MessageResponse(BaseModel):
    reply: str

class MessageInDB(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    user_id: str
    user_message: str
    ai_reply: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
