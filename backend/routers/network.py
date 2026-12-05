
from fastapi import APIRouter, HTTPException

from schemas.network import (
    NetworkScanRequest,
    NetworkScanResponse
)

from services.network_scanner import run_network_scan


router = APIRouter(
    prefix="/network",
    tags=["Network Security"]
)


@router.post("/scan", response_model=NetworkScanResponse)
def scan_network(data: NetworkScanRequest):

    try:
        result = run_network_scan(str(data.target))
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
