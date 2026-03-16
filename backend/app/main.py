from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os
from app.api.v1.api import api_router
from app.db.mongodb import client
from app.core.config import settings
from app.core.exceptions import NextAuraException
from fastapi.responses import JSONResponse
import uvicorn

app = FastAPI(title=settings.PROJECT_NAME, version=settings.VERSION)

@app.exception_handler(NextAuraException)
async def nextaura_exception_handler(request, exc: NextAuraException):
    return JSONResponse(
        status_code=exc.status_code,
        content=exc.detail
    )

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    try:
        # Test database connection
        await client.admin.command('ping')
        print("Successfully connected to MongoDB!")
        
        # Create Performance Indexes
        await db.users.create_index("email", unique=True)
        await db.campaigns.create_index([("user_id", 1), ("start_date", -1)])
        await db.generated_content.create_index([("business_name", 1), ("platform", 1)])
        await db.competitor_analyses.create_index([("competitor_name", 1), ("website", 1)])
        await db.chat_sessions.create_index([("user_id", 1), ("company_id", 1)])
        await db.feedback.create_index([("user_id", 1), ("created_at", -1)])
        await db.campaign_plans.create_index([("business_type", 1), ("budget", 1)])
        await db.posters.create_index([("user_id", 1), ("created_at", -1)])
        
        print("MongoDB Performance Indexes initialized.")
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")

# Include routers
app.include_router(api_router, prefix=settings.API_V1_STR)

# Serve static files
static_path = os.path.join(os.getcwd(), "static")
os.makedirs(static_path, exist_ok=True)
app.mount("/static", StaticFiles(directory=static_path), name="static")

@app.get("/")
async def root():
    return {"message": f"Welcome to {settings.PROJECT_NAME}", "status": "running"}

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
