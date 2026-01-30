from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from .message import Message

class ChatSessionBase(BaseModel):
    topic: Optional[str] = None

class ChatSessionCreate(ChatSessionBase):
    pass

class ChatSessionUpdate(BaseModel):
    topic: Optional[str] = None

class ChatSession(ChatSessionBase):
    id: str 
    created_at: datetime
    messages: List[Message] = []

    class Config:
        from_attributes = True
