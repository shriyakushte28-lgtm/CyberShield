
from pydantic import BaseModel, IPvAnyAddress
from datetime import datetime


class NetworkScanRequest(BaseModel):
    target: IPvAnyAddress


class ScannedPort(BaseModel):
    port: int
    protocol: str
    state: str
    service: str | None = None
    product: str | None = None
    version: str | None = None
    extra_info: str | None = None

    model_config = {"from_attributes": True}

class NetworkPortAnalysis(BaseModel):
    port: int
    protocol: str
    service: str
    risk: str
    title: str
    reason: str
    evidence: str
    recommendation: str

class NetworkScanResponse(BaseModel):
    target: str
    host_status: str
    total_ports_checked: int
    ports: list[ScannedPort]
    analysis: list[NetworkPortAnalysis]


class NetworkScanHistoryResponse(BaseModel):
    id: int
    target: str
    host_status: str
    total_ports_checked: int
    created_at: datetime
    ports: list[ScannedPort]

    model_config = {"from_attributes": True}


class NetworkPortChange(BaseModel):
    port: int
    protocol: str
    service: str | None = None


class NetworkServiceChange(BaseModel):
    port: int
    protocol: str
    old_service: str
    new_service: str


class NetworkScanComparisonSummary(BaseModel):
    newly_opened_count: int
    closed_ports_count: int
    service_changes_count: int
    total_changes: int


class NetworkScanComparisonResponse(BaseModel):
    target: str
    older_scan_id: int
    newer_scan_id: int
    newly_opened: list[NetworkPortChange]
    closed_ports: list[NetworkPortChange]
    service_changes: list[NetworkServiceChange]
    summary: NetworkScanComparisonSummary
