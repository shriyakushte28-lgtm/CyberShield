from pydantic import BaseModel, Field
from typing import Optional, Literal


class FindingCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)

    description: Optional[str] = Field(
        default=None,
        max_length=1000
    )

    module: Literal["Network", "Web", "SOC", "Cloud"]

    severity: Literal["Critical", "High", "Medium", "Low"]


class FindingResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    module: str
    severity: str
    status: str

    model_config = {"from_attributes": True}