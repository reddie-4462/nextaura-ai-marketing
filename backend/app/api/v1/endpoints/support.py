from fastapi import APIRouter, Depends
from app.models.chat import ChatRequest, ChatResponse, ChatMessage, ChatSessionInDB
from app.api.v1.endpoints.auth import get_current_user
from app.services.ai.agents.support_agent import support_agent
from app.db.mongodb import db
from app.core.exceptions import AIAPIException
from datetime import datetime, timedelta

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def support_chat(request: ChatRequest, current_user: dict = Depends(get_current_user)):
    try:
        user_id = str(current_user["_id"])
        company_id = request.company_id or "general"
        
        # Get current session or create one per user AND per company
        session = await db.chat_sessions.find_one({"user_id": user_id, "company_id": company_id})
        if not session:
            session = {
                "user_id": user_id,
                "company_id": company_id,
                "messages": [],
                "priority": "low",
                "status": "open",
                "escalated": False,
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
            await db.chat_sessions.insert_one(session)
        
        # Format history for prompt
        history_list = []
        for msg in request.history[-10:]: # Last 10 messages for context
            history_list.append({
                "role": msg.role,
                "content": msg.content
            })
        
        ai_analysis = await support_agent.get_response(
            user_message=request.message,
            history=history_list
        )
        
        if ai_analysis:
            ai_response = {
                "reply": ai_analysis.reply,
                "topic": ai_analysis.topic,
                "sentiment": ai_analysis.sentiment,
                "is_complaint": ai_analysis.is_complaint,
                "suggested_faqs": ai_analysis.suggested_faqs or []
            }
        else:
            ai_response = {
                "reply": "I'm sorry, I'm having trouble processing that right now.",
                "topic": "general",
                "sentiment": "neutral",
                "is_complaint": False,
                "suggested_faqs": []
            }
        
        # Escalation Logic
        escalation_reason = []
        new_priority = session.get("priority", "low")
        new_status = session.get("status", "open")
        new_escalated = session.get("escalated", False)
        
        # 1. Negative Sentiment
        if ai_response["sentiment"] == "negative":
            escalation_reason.append("Negative sentiment detected")
            new_priority = "high"
            new_escalated = True
            new_status = "escalated"

        # 2. Repeated complaint (> 3 times)
        complaint_count = 0
        if ai_response["is_complaint"]:
            # Check last 10 messages for similar complaints in this company context
            for m in session.get("messages", [])[-10:]:
                if m.get("topic") == ai_response["topic"] and m.get("role") == "user":
                    complaint_count += 1
            
            if complaint_count >= 3:
                escalation_reason.append("Repeated complaint (> 3 times)")
                new_priority = "high"
                new_escalated = True
                new_status = "escalated"

        # 3. Unresolved for > 24 hours
        created_at = session.get("created_at")
        if created_at and datetime.utcnow() - created_at > timedelta(hours=24) and session.get("status") != "resolved":
            escalation_reason.append("Query unresolved for > 24 hours")
            new_priority = "high"
            new_escalated = True
            new_status = "escalated"

        # Update session
        await db.chat_sessions.update_one(
            {"user_id": user_id, "company_id": company_id},
            {
                "$push": {
                    "messages": {
                        "$each": [
                            {"role": "user", "content": request.message, "topic": ai_response["topic"], "timestamp": datetime.utcnow()},
                            {"role": "assistant", "content": ai_response["reply"], "topic": ai_response["topic"], "timestamp": datetime.utcnow()}
                        ]
                    }
                },
                "$set": {
                    "priority": new_priority,
                    "status": new_status,
                    "escalated": new_escalated,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        return ai_response
    except Exception as e:
        print(f"Chat error: {e}")
        raise HTTPException(status_code=500, detail="Failed to process chat message")

@router.get("/history")
async def get_chat_history(current_user: dict = Depends(get_current_user)):
    user_id = str(current_user["_id"])
    session = await db.chat_sessions.find_one({"user_id": user_id})
    if session:
        session["_id"] = str(session["_id"])
        return session["messages"]
    return []
