from datetime import datetime
from enum import Enum

from pydantic import BaseModel, Field


class FindingType(str, Enum):
    LVO = "lvo"
    ICH = "ich"
    NORMAL = "normal"


class Finding(BaseModel):
    type: FindingType
    label: str
    confidence: float = Field(ge=0, le=1)
    description: str


class ScanSummary(BaseModel):
    id: str
    filename: str
    patient_id: str | None = None
    created_at: datetime
    status: str
    primary_finding: str | None = None
    confidence: float | None = None


class ScanAnalysis(BaseModel):
    id: str
    filename: str
    patient_id: str | None = None
    created_at: datetime
    status: str
    findings: list[Finding]
    recommendations: list[str]
    processing_ms: int


class AnalyzeResponse(BaseModel):
    scan: ScanAnalysis
