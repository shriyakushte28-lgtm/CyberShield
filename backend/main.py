from fastapi import FastAPI
from database.database import engine, Base
from models.finding import Finding
from routers.findings import router as findings_router

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CyberShield API",
    description="Unified Cybersecurity Assessment & Monitoring Platform",
    version="1.0.0"
)

app.include_router(findings_router)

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