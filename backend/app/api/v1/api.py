from fastapi import APIRouter
from app.api.v1.endpoints import auth, campaign, support, analytics, competitors, feedback, content, health, ai

api_router = APIRouter()
api_router.include_router(health.router, tags=["system"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(campaign.router, prefix="/campaign", tags=["campaign"])
api_router.include_router(support.router, prefix="/support", tags=["support"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["analytics"])

# Plural and singular prefixes both resolve to the same competitors endpoints
api_router.include_router(competitors.router, prefix="/competitors", tags=["competitors"])
api_router.include_router(competitors.router, prefix="/competitor", tags=["competitors"])

api_router.include_router(feedback.router, prefix="/feedback", tags=["feedback"])
api_router.include_router(content.router, prefix="/content", tags=["content"])
api_router.include_router(ai.router, prefix="/ai", tags=["ai"])
