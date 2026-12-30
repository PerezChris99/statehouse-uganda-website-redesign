import os
import math
import time
from collections import defaultdict, deque
from threading import Lock
from datetime import date
from typing import Literal

from fastapi import FastAPI, Query, Request
from starlette.exceptions import HTTPException as StarletteHTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

APP_VERSION = "0.2.1"
RATE_LIMIT_REQUESTS = max(1, int(os.getenv("MOCK_API_RATE_LIMIT", "120")))
RATE_LIMIT_WINDOW_SECONDS = 60
_rate_limit_lock = Lock()
_rate_limit_buckets = defaultdict(deque)
SOURCE = "Demonstration fixture — not an official publication"
LAST_UPDATED = date(2026, 12, 30).isoformat()
EMPTY_CONTENT = {
    "posts": [],
    "presidents": [],
    "pastPresidents": [],
    "cabinet": [],
    "assentedBills": [],
    "initiatives": [],
    "nationalPriorities": [],
    "media": [],
}

def envelope(data, *, error=None):
    payload = {
        "data": data,
        "source": SOURCE,
        "lastUpdated": LAST_UPDATED,
        "isDemo": True,
    }
    if error:
        payload["error"] = error
    return payload

def unavailable(resource: str, slug: str):
    return JSONResponse(
        status_code=404,
        content=envelope(None, error={
            "code": "VERIFIED_RECORD_NOT_FOUND",
            "message": f"No verified {resource} record is loaded for '{slug}'.",
        }),
    )

def disabled_submission(kind: str):
    return JSONResponse(
        status_code=410,
        content=envelope({
            "accepted": False,
            "stored": False,
            "transmitted": False,
            "message": f"{kind} submissions are disabled. This demonstration does not receive or store personal information.",
        }),
    )

app = FastAPI(
    title="State House Uganda Concept — Mock API",
    version=APP_VERSION,
    description="Fixture-only demonstration API. Responses are marked isDemo. No visitor data is stored.",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)

origins = [
    origin.strip()
    for origin in os.getenv(
        "MOCK_API_ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if origin.strip()
]

class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request, call_next):
        response = await call_next(request)
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        response.headers["Cache-Control"] = "no-store"
        return response

class DemoRateLimitMiddleware(BaseHTTPMiddleware):
    """Process-local mock API throttle. Configure an upstream edge limit for multi-worker deployments."""
    async def dispatch(self, request, call_next):
        if not request.url.path.startswith("/api/v1/") or request.method == "OPTIONS":
            return await call_next(request)
        client_host = request.client.host if request.client else "unknown"
        now = time.monotonic()
        retry_after = 0
        with _rate_limit_lock:
            if len(_rate_limit_buckets) > 10000:
                stale_before = now - RATE_LIMIT_WINDOW_SECONDS
                stale_hosts = [
                    host for host, entries in _rate_limit_buckets.items()
                    if not entries or entries[-1] <= stale_before
                ]
                for host in stale_hosts:
                    _rate_limit_buckets.pop(host, None)
            bucket = _rate_limit_buckets[client_host]
            cutoff = now - RATE_LIMIT_WINDOW_SECONDS
            while bucket and bucket[0] <= cutoff:
                bucket.popleft()
            if len(bucket) >= RATE_LIMIT_REQUESTS:
                retry_after = max(1, math.ceil(RATE_LIMIT_WINDOW_SECONDS - (now - bucket[0])))
                remaining = 0
            else:
                bucket.append(now)
                remaining = max(0, RATE_LIMIT_REQUESTS - len(bucket))
        if retry_after:
            response = JSONResponse(
                status_code=429,
                content=envelope(None, error={
                    "code": "RATE_LIMIT_EXCEEDED",
                    "message": "The demonstration API request limit has been reached. Please retry later.",
                }),
            )
            response.headers["Retry-After"] = str(retry_after)
            response.headers["X-RateLimit-Limit"] = str(RATE_LIMIT_REQUESTS)
            response.headers["X-RateLimit-Remaining"] = "0"
            return response
        response = await call_next(request)
        response.headers["X-RateLimit-Limit"] = str(RATE_LIMIT_REQUESTS)
        response.headers["X-RateLimit-Remaining"] = str(remaining)
        return response

# Add the limiter first and CORS last so preflight and 429 responses also receive CORS headers.
app.add_middleware(DemoRateLimitMiddleware)
app.add_middleware(SecurityHeadersMiddleware)
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Accept", "Content-Type"],
    expose_headers=["Retry-After", "X-RateLimit-Limit", "X-RateLimit-Remaining"],
)

@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content=envelope(None, error={
            "code": "INVALID_REQUEST",
            "message": "The request parameters are invalid for this demonstration endpoint.",
            "fields": [str(error.get("loc", [])) for error in exc.errors()],
        }),
    )

@app.exception_handler(StarletteHTTPException)
async def http_error(request: Request, exc: StarletteHTTPException):
    code = "NOT_FOUND" if exc.status_code == 404 else "HTTP_ERROR"
    message = "The requested demonstration resource does not exist." if exc.status_code == 404 else "The demonstration API could not complete this request."
    return JSONResponse(
        status_code=exc.status_code,
        headers=exc.headers,
        content=envelope(None, error={"code": code, "message": message}),
    )

@app.get("/api/v1/health")
def health():
    return envelope({"status": "ok", "version": APP_VERSION})

@app.get("/api/v1/site")
def site():
    return envelope({
        "name": "State House Uganda — Digital Experience Concept",
        "status": "independent demonstration",
        "notice": "Not the official State House website.",
        "lastUpdated": LAST_UPDATED,
    })

@app.get("/api/v1/navigation")
def navigation():
    sections = [
        {"title": "About Uganda", "path": "/about-uganda"},
        {"title": "The State House", "path": "/the-state-house"},
        {"title": "The President", "path": "/the-president"},
        {"title": "The Vice President", "path": "/the-vice-president"},
        {"title": "The First Lady", "path": "/the-first-lady"},
        {"title": "The Government", "path": "/the-government"},
        {"title": "National Priorities", "path": "/national-priorities"},
        {"title": "Presidential Initiatives", "path": "/presidential-initiatives"},
        {"title": "Media Centre", "path": "/media-centre"},
    ]
    return envelope({"sections": sections})

@app.get("/api/v1/posts")
def posts(
    type: str | None = Query(default=None, max_length=40),
    category: str | None = Query(default=None, max_length=80),
    year: int | None = Query(default=None, ge=1900, le=2200),
    page: int = Query(default=1, ge=1),
):
    return envelope({
        "items": EMPTY_CONTENT["posts"],
        "page": page,
        "pageSize": 12,
        "total": 0,
        "filters": {"type": type, "category": category, "year": year},
        "message": "No PPU media records are loaded. Verified source records and reuse rights are required.",
    })

@app.get("/api/v1/posts/{slug}")
def post_detail(slug: str):
    return unavailable("post", slug)

@app.get("/api/v1/presidents")
def presidents():
    return envelope({
        "items": EMPTY_CONTENT["presidents"],
        "message": "No current officeholder profile is loaded without an authoritative source.",
    })

@app.get("/api/v1/past-presidents")
def past_presidents():
    return envelope({
        "items": EMPTY_CONTENT["pastPresidents"],
        "message": "Historical profiles remain withheld pending source verification.",
    })

@app.get("/api/v1/past-presidents/{slug}")
def past_president_detail(slug: str):
    return unavailable("past president", slug)

@app.get("/api/v1/cabinet")
def cabinet():
    return envelope({
        "items": EMPTY_CONTENT["cabinet"],
        "message": "Cabinet names and portfolios are withheld pending verification against a current official list.",
    })

@app.get("/api/v1/assented-bills")
def assented_bills():
    return envelope({
        "items": EMPTY_CONTENT["assentedBills"],
        "message": "Bill records require an authoritative Parliament or Gazette source.",
    })

@app.get("/api/v1/assented-bills/{slug}")
def assented_bill_detail(slug: str):
    return unavailable("assented bill", slug)

@app.get("/api/v1/initiatives")
def initiatives():
    return envelope({
        "items": EMPTY_CONTENT["initiatives"],
        "message": "Initiative details and progress claims require source verification.",
    })

@app.get("/api/v1/initiatives/{slug}")
def initiative_detail(slug: str):
    return unavailable("initiative", slug)

@app.get("/api/v1/national-priorities")
def national_priorities():
    return envelope({
        "items": EMPTY_CONTENT["nationalPriorities"],
        "message": "Priority framework documents and current status must be verified before records are loaded.",
    })

@app.get("/api/v1/media")
def media(media_type: Literal["photo", "video"] | None = Query(default=None, alias="type")):
    return envelope({
        "type": media_type,
        "items": EMPTY_CONTENT["media"],
        "message": "No photographs or videos are loaded without authentic source files, captions, credits and reuse permission.",
    })

@app.get("/api/v1/search")
def search(q: str = Query(default="", max_length=120)):
    return envelope({
        "query": q,
        "results": [],
        "message": "The content index is empty until source-verified records are approved.",
    })

@app.post("/api/v1/contact")
def contact():
    return disabled_submission("Contact")

@app.post("/api/v1/protocol-request")
def protocol_request():
    return disabled_submission("Protocol request")
