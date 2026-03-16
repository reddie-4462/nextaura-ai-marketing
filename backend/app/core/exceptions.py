from typing import Any, Dict, Optional
from fastapi import HTTPException, status

class NextAuraException(HTTPException):
    def __init__(
        self,
        status_code: int,
        message: str,
        code: str = "INTERNAL_SERVER_ERROR",
        details: Optional[Dict[str, Any]] = None
    ):
        super().__init__(
            status_code=status_code,
            detail={
                "code": code,
                "message": message,
                "details": details or {}
            }
        )

class AIAPIException(NextAuraException):
    def __init__(self, message: str = "AI Engine failed to synthesize response", details: Optional[Dict[str, Any]] = None):
        super().__init__(
            status_code=status.HTTP_502_BAD_GATEWAY,
            message=message,
            code="AI_ENGINE_FAILURE",
            details=details
        )

class DatabaseException(NextAuraException):
    def __init__(self, message: str = "Database operation failed", details: Optional[Dict[str, Any]] = None):
        super().__init__(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            message=message,
            code="DATABASE_FAILURE",
            details=details
        )

class ValidationException(NextAuraException):
    def __init__(self, message: str = "Invalid input data", details: Optional[Dict[str, Any]] = None):
        super().__init__(
            status_code=status.HTTP_400_BAD_REQUEST,
            message=message,
            code="VALIDATION_ERROR",
            details=details
        )

class ResourceNotFoundException(NextAuraException):
    def __init__(self, message: str = "Requested resource not found", details: Optional[Dict[str, Any]] = None):
        super().__init__(
            status_code=status.HTTP_404_NOT_FOUND,
            message=message,
            code="RESOURCE_NOT_FOUND",
            details=details
        )
