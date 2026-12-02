from pydantic import BaseModel
from typing import Optional


class FindingCreate(BaseModel):
    title: str
    description: Optional[str] = None
    module: str
    severity: str


class FindingResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    module: str
    severity: str
    status: str

    model_config = {"from_attributes": True}