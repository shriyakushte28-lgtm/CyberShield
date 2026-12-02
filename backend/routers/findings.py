from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.database import SessionLocal
from models.finding import Finding
from schemas.finding import FindingCreate, FindingResponse

router = APIRouter(prefix="/findings", tags=["Findings"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=FindingResponse)
def create_finding(data: FindingCreate, db: Session = Depends(get_db)):
    finding = Finding(**data.model_dump())

    db.add(finding)
    db.commit()
    db.refresh(finding)

    return finding


@router.get("/", response_model=list[FindingResponse])
def get_findings(db: Session = Depends(get_db)):
    return db.query(Finding).all()