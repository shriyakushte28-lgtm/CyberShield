
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from database.dependencies import get_db

from schemas.network import (
    NetworkScanRequest,
    NetworkScanResponse,
    NetworkScanComparisonResponse
)
from services.network_comparison import compare_network_scans

from services.network_scanner import run_network_scan
from services.network_history import save_network_scan
from services.network_analyzer import analyze_scan
from services.network_finding_service import save_network_findings

from sqlalchemy.orm import selectinload
from models.network_scan import NetworkScan
from schemas.network import NetworkScanHistoryResponse

router = APIRouter(
    prefix="/network",
    tags=["Network Security"]
)


@router.post("/scan", response_model=NetworkScanResponse)
def scan_network(
    data: NetworkScanRequest,
    db: Session = Depends(get_db)
):
    try:
        # Execute the actual Nmap scan
        result = run_network_scan(str(data.target))

        # Analyse the detected ports
        analysis = analyze_scan(result)

        # Save original scan results in SQLite
        save_network_scan(db, result)

        # Create persistent security findings
        save_network_findings(db, result, analysis)

        # Include security analysis in the API response
        result["analysis"] = analysis

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except RuntimeError as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

    except SQLAlchemyError:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Database error while saving network scan"
        )


@router.get(
    "/history",
    response_model=list[NetworkScanHistoryResponse]
)
def get_network_scan_history(
    db: Session = Depends(get_db)
):
    scans = (
        db.query(NetworkScan)
        .options(selectinload(NetworkScan.ports))
        .order_by(NetworkScan.created_at.desc())
        .all()
    )

    return scans


@router.get(
    "/compare/{older_scan_id}/{newer_scan_id}",
    response_model=NetworkScanComparisonResponse
)
def compare_scans(
    older_scan_id: int,
    newer_scan_id: int,
    db: Session = Depends(get_db)
):
    if older_scan_id == newer_scan_id:
        raise HTTPException(
            status_code=400,
            detail="Please provide two different scan IDs."
        )

    older_scan = (
        db.query(NetworkScan)
        .options(selectinload(NetworkScan.ports))
        .filter(NetworkScan.id == older_scan_id)
        .first()
    )

    newer_scan = (
        db.query(NetworkScan)
        .options(selectinload(NetworkScan.ports))
        .filter(NetworkScan.id == newer_scan_id)
        .first()
    )

    if older_scan is None or newer_scan is None:
        raise HTTPException(
            status_code=404,
            detail="One or both scan records were not found."
        )

    try:
        return compare_network_scans(
            older_scan,
            newer_scan
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )
