from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from app.core.config import settings

httpBearer = HTTPBearer(auto_error=True)

ALGORITHM = "HS256"

def get_current_member_id(credentials: HTTPAuthorizationCredentials = Depends(httpBearer)) -> int:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[ALGORITHM])
        memberId = payload.get("memberId")
        memberId = int(memberId) if memberId is not None else None
        if not memberId:
            raise ValueError
        return memberId
    except (JWTError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid token")

