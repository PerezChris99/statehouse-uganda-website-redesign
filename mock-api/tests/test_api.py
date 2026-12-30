from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)

def assert_demo_envelope(payload):
    assert payload["isDemo"] is True
    assert payload["source"]
    assert payload["lastUpdated"] == "2026-12-30"

def test_site_and_navigation_are_demo_enveloped():
    for path in ("/api/v1/site", "/api/v1/navigation", "/api/v1/health"):
        response = client.get(path)
        assert response.status_code == 200
        assert_demo_envelope(response.json())

def test_required_collection_endpoints_are_present_and_empty():
    paths = (
        "/api/v1/posts",
        "/api/v1/presidents",
        "/api/v1/past-presidents",
        "/api/v1/cabinet",
        "/api/v1/assented-bills",
        "/api/v1/initiatives",
        "/api/v1/national-priorities",
        "/api/v1/media?type=photo",
        "/api/v1/media?type=video",
        "/api/v1/search?q=Cabinet",
    )
    for path in paths:
        response = client.get(path)
        assert response.status_code == 200, path
        assert_demo_envelope(response.json())

def test_detail_endpoints_return_consistent_demo_404s():
    paths = (
        "/api/v1/posts/example",
        "/api/v1/past-presidents/example",
        "/api/v1/assented-bills/example",
        "/api/v1/initiatives/example",
    )
    for path in paths:
        response = client.get(path)
        assert response.status_code == 404
        assert_demo_envelope(response.json())
        assert response.json()["error"]["code"] == "VERIFIED_RECORD_NOT_FOUND"

def test_contact_and_protocol_submissions_are_never_accepted_or_stored():
    for path in ("/api/v1/contact", "/api/v1/protocol-request"):
        response = client.post(path, json={"name": "synthetic test"})
        assert response.status_code == 410
        assert_demo_envelope(response.json())
        assert response.json()["data"]["accepted"] is False
        assert response.json()["data"]["stored"] is False
        assert response.json()["data"]["transmitted"] is False

def test_invalid_query_still_uses_demo_envelope():
    response = client.get("/api/v1/posts?page=0")
    assert response.status_code == 422
    assert_demo_envelope(response.json())
    assert response.json()["error"]["code"] == "INVALID_REQUEST"

def test_security_headers_are_added():
    response = client.get("/api/v1/site")
    assert response.headers["x-content-type-options"] == "nosniff"
    assert response.headers["referrer-policy"] == "strict-origin-when-cross-origin"
    assert response.headers["cache-control"] == "no-store"


def test_rate_limit_uses_demo_error_envelope_and_retry_after(monkeypatch):
    import app.main as api_module

    api_module._rate_limit_buckets.clear()
    monkeypatch.setattr(api_module, "RATE_LIMIT_REQUESTS", 2)
    headers = {"Origin": api_module.origins[0]}
    first = client.get("/api/v1/site", headers=headers)
    second = client.get("/api/v1/site", headers=headers)
    limited = client.get("/api/v1/site", headers=headers)
    assert first.status_code == 200
    assert second.status_code == 200
    assert limited.status_code == 429
    assert_demo_envelope(limited.json())
    assert limited.json()["error"]["code"] == "RATE_LIMIT_EXCEEDED"
    assert int(limited.headers["retry-after"]) >= 1
    assert limited.headers["x-content-type-options"] == "nosniff"
    assert limited.headers["cache-control"] == "no-store"
    assert limited.headers["access-control-allow-origin"] == api_module.origins[0]
    api_module._rate_limit_buckets.clear()

def test_unmatched_api_routes_use_consistent_error_envelope():
    response = client.get("/api/v1/not-a-real-endpoint")
    assert response.status_code == 404
    assert_demo_envelope(response.json())
    assert response.json()["error"]["code"] == "NOT_FOUND"
