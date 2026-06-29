const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type Finding = {
  type: "lvo" | "ich" | "normal";
  label: string;
  confidence: number;
  description: string;
};

export type ScanAnalysis = {
  id: string;
  filename: string;
  patient_id: string | null;
  created_at: string;
  status: string;
  findings: Finding[];
  recommendations: string[];
  processing_ms: number;
};

export type ScanSummary = {
  id: string;
  filename: string;
  patient_id: string | null;
  created_at: string;
  status: string;
  primary_finding: string | null;
  confidence: number | null;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, init);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function listScans(): Promise<ScanSummary[]> {
  return request<ScanSummary[]>("/api/v1/scans");
}

export async function getScan(scanId: string): Promise<ScanAnalysis> {
  return request<ScanAnalysis>(`/api/v1/scans/${scanId}`);
}

export async function analyzeScan(
  file: File,
  patientId?: string,
): Promise<ScanAnalysis> {
  const form = new FormData();
  form.append("file", file);
  if (patientId) form.append("patient_id", patientId);

  const data = await request<{ scan: ScanAnalysis }>("/api/v1/scans/analyze", {
    method: "POST",
    body: form,
  });

  return data.scan;
}
