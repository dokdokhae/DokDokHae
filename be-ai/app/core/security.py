from fastapi import Depends, HTTPException, Header
from typing import Optional

def get_current_member_id(x_user_id: Optional[str] = Header(None, alias="X-User-Id")) -> int:
    """
    Gateway에서 검증된 JWT 토큰에서 추출한 사용자 ID를 X-User-Id 헤더로 받아옵니다.
    Gateway가 JWT 검증을 담당하므로 FastAPI에서는 단순히 헤더 값만 확인합니다.
    """
    if not x_user_id:
        raise HTTPException(status_code=401, detail="Missing X-User-Id header")
    
    try:
        member_id = int(x_user_id)
        if member_id <= 0:
            raise ValueError("Invalid member ID")
        return member_id
    except (ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid user ID format")

