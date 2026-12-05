from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.database import engine, Base
from models.finding import Finding
from models.network_scan import NetworkScan, NetworkPort

from routers.findings import router as findings_router
from routers.network import router as network_router

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CyberShield API",
    description="Unified Cybersecurity Assessment & Monitoring Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(findings_router)
app.include_router(network_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to CyberShield!",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CyberShield",
        "database": "connected"
    }