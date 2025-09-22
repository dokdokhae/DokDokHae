from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder
from typing import Optional, List, Dict, Any

def success(data: dict | None = None, status_code: int = 200) -> JSONResponse:
    if data is None:
        data = {}
    content = jsonable_encoder({"status": "SUCCESS", "data": data})
    return JSONResponse(content=content, status_code=status_code)

def fail(message: str, status_code: int = 400, code: Optional[str] = "ERROR", errors: Optional[List[Dict[str, Any]]] = None) -> JSONResponse:
    body: Dict[str, Any] = {"status": "ERROR", "code": code or "ERROR", "message": message}
    if errors:
        body["errors"] = errors
    return JSONResponse(content=body, status_code=status_code)

