from fastapi import APIRouter
from app.services.ai.groq_client import groq_service
from app.core.exceptions import AIAPIException

router = APIRouter()

@router.get("/test")
async def test_ai_integration():
    """
    Diagnostic endpoint to verify Groq AI connectivity.
    Sends a sample prompt and returns the raw text response.
    """
    prompt = "Hello! I am testing the NEXTAURA AI integration. Please respond with a short greeting and confirm that you are the Llama3 70B model running on Groq."
    
    try:
        # Call generate_text directly on the groq_service singleton
        response = await groq_service.generate_text(prompt)
        
        if not response:
            raise AIAPIException(message="Groq AI returned an empty response")
            
        return {
            "status": "success",
            "model": groq_service.model,
            "prompt": prompt,
            "response": response
        }
    except Exception as e:
        raise AIAPIException(message=f"Groq AI integration test failed: {str(e)}")
