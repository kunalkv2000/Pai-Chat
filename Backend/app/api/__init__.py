from fastapi import APIRouter
from .endpoints import session, message

api_router = APIRouter()
api_router.include_router(session.router, prefix="/chat", tags=["sessions"])
api_router.include_router(message.router, prefix="/chat", tags=["messages"])
