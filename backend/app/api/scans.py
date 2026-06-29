from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from app.models.schemas import AnalyzeResponse, ScanAnalysis
from app.services.analysis import analyze_ct_file, scan_store

router = APIRouter(prefix="/scans", tags=["scans"])


@router.get("", response_model=list)
def list_scans():
  return scan_store.list_scans()


@router.get("/{scan_id}", response_model=ScanAnalysis)
def get_scan(scan_id: str):
  scan = scan_store.get_scan(scan_id)
  if not scan:
    raise HTTPException(status_code=404, detail="Scan not found")
  return scan


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_scan(
  file: UploadFile = File(...),
  patient_id: str | None = Form(default=None),
):
  if not file.filename:
    raise HTTPException(status_code=400, detail="Filename is required")

  allowed = {".dcm", ".dicom", ".png", ".jpg", ".jpeg", ".nii", ".nii.gz"}
  suffix = file.filename.lower()
  if not any(suffix.endswith(ext) for ext in allowed):
    raise HTTPException(
      status_code=400,
      detail="Unsupported file type. Upload DICOM (.dcm), PNG, JPEG, or NIfTI.",
    )

  content = await file.read()
  if not content:
    raise HTTPException(status_code=400, detail="Empty file")

  scan = analyze_ct_file(filename=file.filename, content=content, patient_id=patient_id)
  scan_store.save_scan(scan)
  return AnalyzeResponse(scan=scan)
