from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import ChatData
from app.schemas import Message as MessageSchema, MessageCreate
from openai import OpenAI
from app.core.config import settings
from app.core.prompts import SYSTEM_PROMPT

router = APIRouter()

client = OpenAI(
  base_url=settings.BASE_URL,
  api_key=settings.OPENAI_API_KEY
)

@router.post("/sessions/{session_id}/messages", response_model=MessageSchema)
def create_message(session_id: str, message: MessageCreate, db: Session = Depends(get_db)):
    # Check if session exists
    session_exists = db.query(ChatData).filter(ChatData.session_id == session_id).first()
    if not session_exists:
         raise HTTPException(status_code=404, detail="Session not found")

    db_message = ChatData(
        session_id=session_id,
        content=message.content,
        role=message.role
    )
    db.add(db_message)
    db.commit()
    db.refresh(db_message)

    if message.role == "user":
        messages_history = db.query(ChatData).filter(
            ChatData.session_id == session_id,
            ChatData.content.isnot(None),
            ChatData.role.isnot(None)
        ).order_by(ChatData.id).all()
        
        conversation = [{"role": "system", "content": SYSTEM_PROMPT}]
        for msg in messages_history:
             conversation.append({"role": msg.role, "content": msg.content})

        try:
            completion = client.chat.completions.create(
                model=settings.MODEL,
                messages=conversation
            )
            ai_content = completion.choices[0].message.content
            
            ai_message = ChatData(
                session_id=session_id,
                content=ai_content,
                role="assistant"
            )
            db.add(ai_message)
            db.commit()
            
        except Exception as e:
            print(f"Error calling OpenRouter: {e}")
            pass

    return {
        "id": db_message.id,
        "session_id": db_message.session_id,
        "content": db_message.content,
        "role": db_message.role,
        "created_at": db_message.created_at
    }
