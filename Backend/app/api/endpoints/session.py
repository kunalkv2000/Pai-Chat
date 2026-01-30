from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
import uuid
from app.core.database import get_db
from app.models import ChatData
from app.schemas import ChatSession as ChatSessionSchema, ChatSessionCreate, ChatSessionUpdate, Message as MessageSchema

router = APIRouter()

@router.post("/sessions", response_model=ChatSessionSchema)
def create_session(session: ChatSessionCreate, db: Session = Depends(get_db)):
    try:
        session_id = str(uuid.uuid4())
        db_session = ChatData(
            session_id=session_id,
            topic=session.topic,
            content=None,
            role=None
        )
        db.add(db_session)
        db.commit()
        db.refresh(db_session)
        
        return {
            "id": session_id,
            "topic": db_session.topic,
            "created_at": db_session.created_at,
            "messages": []
        }
    except Exception as e:
        print(f"Error creating session: {e}", flush=True)
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sessions", response_model=List[ChatSessionSchema])
def get_sessions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    # Get distinct session_ids with their metadata
    subquery = db.query(
        ChatData.session_id,
        func.min(ChatData.created_at).label("created_at")
    ).group_by(ChatData.session_id).subquery()
    
    session_ids = db.query(subquery).offset(skip).limit(limit).all()
    
    result = []
    for row in session_ids:
        session_id = row.session_id
        # Get all rows for this session
        session_rows = db.query(ChatData).filter(ChatData.session_id == session_id).order_by(ChatData.id).all()
        
        # Find topic from first row (session creation row)
        topic = None
        messages = []
        created_at = row.created_at
        
        for r in session_rows:
            if r.topic is not None:
                topic = r.topic
            if r.content is not None and r.role is not None:
                messages.append({
                    "id": r.id,
                    "session_id": r.session_id,
                    "content": r.content,
                    "role": r.role,
                    "created_at": r.created_at
                })
        
        result.append({
            "id": session_id,
            "topic": topic,
            "created_at": created_at,
            "messages": messages
        })
    
    return result

@router.get("/sessions/{session_id}", response_model=ChatSessionSchema)
def get_session(session_id: str, db: Session = Depends(get_db)):
    session_rows = db.query(ChatData).filter(ChatData.session_id == session_id).order_by(ChatData.id).all()
    
    if not session_rows:
        raise HTTPException(status_code=404, detail="Session not found")
    
    topic = None
    messages = []
    created_at = session_rows[0].created_at
    
    for r in session_rows:
        if r.topic is not None:
            topic = r.topic
        if r.content is not None and r.role is not None:
            messages.append({
                "id": r.id,
                "session_id": r.session_id,
                "content": r.content,
                "role": r.role,
                "created_at": r.created_at
            })
    
    return {
        "id": session_id,
        "topic": topic,
        "created_at": created_at,
        "messages": messages
    }

@router.patch("/sessions/{session_id}", response_model=ChatSessionSchema)
def update_session(session_id: str, session_update: ChatSessionUpdate, db: Session = Depends(get_db)):
    session_rows = db.query(ChatData).filter(ChatData.session_id == session_id).all()
    
    if not session_rows:
        raise HTTPException(status_code=404, detail="Session not found")
    
    if session_update.topic is not None:
        # Update topic on the first row (session creation row)
        session_rows[0].topic = session_update.topic
        db.commit()
        db.refresh(session_rows[0])
    
    return get_session(session_id, db)

@router.delete("/sessions/{session_id}")
def delete_session(session_id: str, db: Session = Depends(get_db)):
    session_rows = db.query(ChatData).filter(ChatData.session_id == session_id).all()
    
    if not session_rows:
        raise HTTPException(status_code=404, detail="Session not found")
    
    for row in session_rows:
        db.delete(row)
    db.commit()
    
    return {"message": "Session deleted successfully"}
