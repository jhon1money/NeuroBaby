from decimal import Decimal

from app.services.service import _serialize


def test_service_serializer_converts_decimal_price() -> None:
    payload = {"name": "Therapy", "price": Decimal("95.50"), "description": None}

    result = _serialize(payload)

    assert result["price"] == 95.5
    assert "description" not in result

