
from pydantic import BaseModel, Field, IPvAnyAddress


class NetworkScanRequest(BaseModel):
    target: IPvAnyAddress


class ScannedPort(BaseModel):
    port: int
    protocol: str
    state: str
    service: str


class NetworkScanResponse(BaseModel):
    target: str
    host_status: str
    total_ports_checked: int
    ports: list[ScannedPort]
