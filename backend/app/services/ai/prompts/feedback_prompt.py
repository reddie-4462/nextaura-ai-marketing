from pydantic import BaseModel

class FeedbackAnalysisResponse(BaseModel):
    sentiment: str
    urgency: str
    ai_summary: str

def get_feedback_prompt(content: str) -> str:
    return f"""
    You are a customer success AI for NEXTAURA. Analyze this customer feedback:
    "{content}"
    
    Tasks:
    1. Determine sentiment (Positive, Neutral, Negative).
    2. Determine urgency (High, Medium, Low) based on technical issues, churn risk, or legal threats.
    3. Provide a brief 1-sentence summary.
    
    Return strictly as JSON with:
    {{
        "sentiment": "The sentiment value",
        "urgency": "The urgency value",
        "ai_summary": "The brief summary"
    }}
    """
