
from pydantic import BaseModel, IPvAnyAddress
from datetime import datetime


class NetworkScanRequest(BaseModel):
    target: IPvAnyAddress


class ScannedPort(BaseModel):
    port: int
    protocol: str
    state: str
    service: str | None = None

    model_config = {"from_attributes": True}


class NetworkScanResponse(BaseModel):
    target: str
    host_status: str
    total_ports_checked: int
    ports: list[ScannedPort]


class NetworkScanHistoryResponse(BaseModel):
    id: int
    target: str
    host_status: str
    total_ports_checked: int
    created_at: datetime
    ports: list[ScannedPort]

    model_config = {"from_attributes": True}
