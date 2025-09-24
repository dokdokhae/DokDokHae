from fastapi import Depends, HTTPException, Header, Request
from typing import Optional
from jose import JWTError, jwt
from app.core.config import settings

def extract_jwt_token(request: Request) -> Optional[str]:
    """
    요청에서 JWT 토큰을 추출합니다.
    Authorization 헤더에서 Bearer 토큰을 추출합니다.
    """
    authorization: str = request.headers.get("Authorization")
    if not authorization:
        return None
    
    try:
        scheme, token = authorization.split()
        if scheme.lower() != "bearer":
            return None
        return token
    except ValueError:
        return None

def get_current_member_id(request: Request) -> int:
    """
    JWT 토큰에서 memberId를 추출합니다.
    Gateway에서 JWT 검증을 완료했으므로 토큰에서 직접 memberId를 추출합니다.
    """
    token = extract_jwt_token(request)
    if not token:
        raise HTTPException(status_code=401, detail="Missing or invalid token")
    
    try:
        # JWT 토큰 디코딩
        payload = jwt.decode(token, settings.JWT_SECRET_KEY, algorithms=[settings.JWT_ALGORITHM])
        
        # memberId 추출 (다양한 필드명 지원)
        member_id = payload.get("memberId") or payload.get("member_id") or payload.get("user_id") or payload.get("sub")
        
        if not member_id:
            raise HTTPException(status_code=401, detail="Member ID not found in token")
        
        # memberId를 정수로 변환
        member_id = int(member_id)
        if member_id <= 0:
            raise ValueError("Invalid member ID")
        
        return member_id
        
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    except (ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid member ID format in token")

