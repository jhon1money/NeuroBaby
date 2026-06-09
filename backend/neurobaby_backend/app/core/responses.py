from typing import Any


def success_response(data: Any = None, message: str = "OK") -> dict[str, Any]:
    payload: dict[str, Any] = {
        "success": True,
        "message": message,
    }
    if data is not None:
        payload["data"] = data
    return payload

