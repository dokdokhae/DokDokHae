from fastapi.responses import JSONResponse
from typing import Optional, List, Dict, Any

def success(data: dict | None = None, statusCode: int = 200) -> JSONResponse:
    if data is None:
        data = {}
    return JSONResponse(content={"status": "SUCCESS", "data": data}, status_code=statusCode)

def fail(message: str, statusCode: int = 400, code: Optional[str] = "ERROR", errors: Optional[List[Dict[str, Any]]] = None) -> JSONResponse:
    body: Dict[str, Any] = {"status": "ERROR", "code": code or "ERROR", "message": message}
    if errors:
        body["errors"] = errors
    return JSONResponse(content=body, status_code=statusCode)

