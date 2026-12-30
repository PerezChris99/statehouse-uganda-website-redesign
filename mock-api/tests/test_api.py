from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_site_endpoint_is_marked_as_demo():
    response = client.get("/api/v1/site")
    assert response.status_code == 200
    assert response.json()["isDemo"] is True

def test_posts_are_empty_until_verified_sources_exist():
    payload = client.get("/api/v1/posts").json()
    assert payload["isDemo"] is True
    assert payload["data"]["items"] == []

def test_contact_does_not_accept_or_store_data():
    payload = client.post("/api/v1/contact").json()
    assert payload["accepted"] is False
    assert payload["stored"] is False
