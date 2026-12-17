import os
from datetime import date

import pytest
from fastapi.testclient import TestClient


@pytest.fixture()
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("SPENDLY_DB", str(tmp_path / "test.db"))
    import importlib
    from app import database, main
    importlib.reload(database)
    importlib.reload(main)
    with TestClient(main.app) as c:
        yield c


def new(client, **kw):
    data = {"title": "Lunch", "amount": 8.5, "category": "Food", "date": date.today().isoformat()} | kw
    return client.post("/expenses", json=data)


def test_create_and_list(client):
    res = new(client)
    assert res.status_code == 201
    assert res.json()["id"] == 1
    assert len(client.get("/expenses").json()) == 1


def test_validation_rejects_bad_input(client):
    assert new(client, amount=-5).status_code == 422
    assert new(client, title="").status_code == 422
    assert new(client, category="Cars").status_code == 422


def test_delete(client):
    expense_id = new(client).json()["id"]
    assert client.delete(f"/expenses/{expense_id}").status_code == 204
    assert client.delete(f"/expenses/{expense_id}").status_code == 404


def test_stats(client):
    new(client, amount=10)
    new(client, amount=5.25, category="Fun")
    new(client, amount=20, date="2020-01-01")
    stats = client.get("/stats").json()
    assert stats["total"] == 35.25
    assert stats["this_month"] == 15.25
    assert stats["by_category"]["Fun"] == 5.25
    assert stats["count"] == 3
