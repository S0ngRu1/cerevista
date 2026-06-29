from __future__ import annotations

import hashlib
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path

from app.config import settings
from app.models.schemas import Finding, FindingType, ScanAnalysis, ScanSummary


class ScanStore:
  def __init__(self) -> None:
    self._scans: dict[str, ScanAnalysis] = {}

  def list_scans(self) -> list[ScanSummary]:
    return [
      ScanSummary(
        id=scan.id,
        filename=scan.filename,
        patient_id=scan.patient_id,
        created_at=scan.created_at,
        status=scan.status,
        primary_finding=scan.findings[0].label if scan.findings else None,
        confidence=scan.findings[0].confidence if scan.findings else None,
      )
      for scan in sorted(self._scans.values(), key=lambda item: item.created_at, reverse=True)
    ]

  def get_scan(self, scan_id: str) -> ScanAnalysis | None:
    return self._scans.get(scan_id)

  def save_scan(self, scan: ScanAnalysis) -> ScanAnalysis:
    self._scans[scan.id] = scan
    return scan


scan_store = ScanStore()


def _mock_findings(seed: str) -> list[Finding]:
  digest = int(hashlib.sha256(seed.encode()).hexdigest(), 16)
  scenario = digest % 3

  if scenario == 0:
    return [
      Finding(
        type=FindingType.LVO,
        label="Large Vessel Occlusion (LVO)",
        confidence=0.764,
        description="Suspected large vessel occlusion detected on NCCT. Recommend urgent CTA and stroke team activation.",
      ),
      Finding(
        type=FindingType.ICH,
        label="Intracranial Hemorrhage",
        confidence=0.12,
        description="No significant hemorrhage pattern detected.",
      ),
    ]

  if scenario == 1:
    return [
      Finding(
        type=FindingType.ICH,
        label="Intracranial Hemorrhage (ICH)",
        confidence=0.973,
        description="Hyperdense lesion consistent with intracranial hemorrhage. Contraindication for thrombolysis should be evaluated.",
      ),
      Finding(
        type=FindingType.LVO,
        label="Large Vessel Occlusion",
        confidence=0.08,
        description="No clear LVO pattern on non-contrast CT.",
      ),
    ]

  return [
    Finding(
      type=FindingType.NORMAL,
      label="No Acute Finding",
      confidence=0.891,
      description="No acute large vessel occlusion or intracranial hemorrhage detected on this slice.",
    )
  ]


def analyze_ct_file(
  *,
  filename: str,
  content: bytes,
  patient_id: str | None = None,
) -> ScanAnalysis:
  start = time.perf_counter()
  scan_id = str(uuid.uuid4())
  upload_dir = Path(settings.upload_dir)
  upload_dir.mkdir(parents=True, exist_ok=True)
  (upload_dir / f"{scan_id}_{filename}").write_bytes(content)

  findings = _mock_findings(f"{filename}:{len(content)}")
  processing_ms = int((time.perf_counter() - start) * 1000) + 420

  recommendations = [
    "Share results with the on-call stroke team within 15 minutes.",
    "Correlate AI output with NIHSS and clinical presentation.",
    "Consider contrast CT (CTA/CTP) if LVO is suspected and not contraindicated.",
  ]

  if findings[0].type == FindingType.ICH:
    recommendations.insert(0, "Evaluate anticoagulation reversal protocols before reperfusion therapy.")

  return ScanAnalysis(
    id=scan_id,
    filename=filename,
    patient_id=patient_id,
    created_at=datetime.now(timezone.utc),
    status="completed",
    findings=findings,
    recommendations=recommendations,
    processing_ms=processing_ms,
  )
