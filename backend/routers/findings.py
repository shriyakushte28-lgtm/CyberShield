from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from database.dependencies import get_db
from models.finding import Finding
from schemas.finding import FindingCreate, FindingResponse


router = APIRouter(prefix="/findings", tags=["Findings"])


@router.post("/", response_model=FindingResponse)
def create_finding(data: FindingCreate, db: Session = Depends(get_db)):
    try:
        finding = Finding(**data.model_dump())

        db.add(finding)
        db.commit()
        db.refresh(finding)

        return finding

    except SQLAlchemyError:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Database error while creating finding"
        )


@router.get("/", response_model=list[FindingResponse])
def get_findings(db: Session = Depends(get_db)):
    return db.query(Finding).all()