from sqlalchemy import Column, Integer, String, Text, DateTime
from datetime import datetime
import uuid
from app.core.database import Base

class ChatData(Base):
    __tablename__ = "chat_data"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True, default=lambda: str(uuid.uuid4()))
    topic = Column(String, nullable=True)
    content = Column(Text, nullable=True)
    role = Column(String, nullable=True)  # 'user', 'assistant', or 'system'
    created_at = Column(DateTime, default=datetime.utcnow)
