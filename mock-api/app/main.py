from datetime import date
from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="State House Concept Mock API", version="0.1.0", description="Fixture-only demonstration API. No personal data is stored.")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"], allow_credentials=False, allow_methods=["GET"], allow_headers=["Accept"])

SOURCE = "Demonstration fixture — not an official publication"
UPDATED = date(2026, 12, 30).isoformat()
def envelope(data):
    return {"data": data, "source": SOURCE, "lastUpdated": UPDATED, "isDemo": True}

@app.get("/api/v1/site")
def site():
    return envelope({"name": "State House Uganda digital experience concept", "notice": "Independent concept. Not the official State House website."})

@app.get("/api/v1/navigation")
def navigation():
    return envelope({"sections": ["About Uganda", "The State House", "The President", "The Vice President", "The First Lady", "The Government", "National Priorities", "Presidential Initiatives", "Media Centre"]})

@app.get("/api/v1/posts")
def posts(type: str | None = None, category: str | None = None, year: int | None = None, page: int = Query(1, ge=1)):
    return envelope({"items": [], "page": page, "pageSize": 12, "total": 0, "filters": {"type": type, "category": category, "year": year}, "message": "No real PPU media fixtures are loaded. Verified records are required before publication."})

@app.get("/api/v1/search")
def search(q: str = Query("", max_length=120)):
    return envelope({"query": q, "results": [], "message": "Search index is empty until verified source records are loaded."})

@app.get("/api/v1/presidents")
def presidents():
    return envelope({"items": [], "message": "No officeholder fixture data is published without source verification."})

@app.get("/api/v1/cabinet")
def cabinet():
    return envelope({"items": [], "message": "Cabinet list withheld pending verification against an authoritative current source."})

@app.get("/api/v1/initiatives")
def initiatives():
    return envelope({"items": [], "message": "Initiative records require source attribution and current status verification."})

@app.get("/api/v1/assented-bills")
def bills():
    return envelope({"items": [], "message": "Bill records require an authoritative parliamentary or gazette source."})

@app.post("/api/v1/contact")
def contact():
    return {"accepted": False, "stored": False, "isDemo": True, "message": "Contact submission is disabled in this demonstration."}

@app.post("/api/v1/protocol-request")
def protocol_request():
    return {"accepted": False, "stored": False, "isDemo": True, "message": "Protocol requests are disabled in this demonstration."}
