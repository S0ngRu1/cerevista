"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { analyzeScan, getScan, type ScanAnalysis } from "@/lib/api";

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const existingScanId = searchParams.get("scan");

  const [file, setFile] = useState<File | null>(null);
  const [patientId, setPatientId] = useState("");
  const [result, setResult] = useState<ScanAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!existingScanId) return;
    setLoading(true);
    getScan(existingScanId)
      .then(setResult)
      .catch(() => setError("Scan not found."))
      .finally(() => setLoading(false));
  }, [existingScanId]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!file) {
      setError("Please select a CT file.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const scan = await analyzeScan(file, patientId || undefined);
      setResult(scan);
      router.replace(`/analyze?scan=${scan.id}`);
    } catch {
      setError("Analysis failed. Ensure the backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
        Analysis
      </p>
      <h1 className="font-display mt-2 text-4xl tracking-tight text-[var(--ink)]">
        Upload CT for AI prediction
      </h1>
      <p className="mt-2 max-w-2xl text-[var(--body-muted)]">
        Upload DICOM, PNG, or NIfTI files. The model returns LVO / ICH findings
        with confidence scores and clinical recommendations.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="rounded-[22px] border border-[var(--card-border)] bg-white p-8"
        >
          <label className="block">
            <span className="text-sm font-medium">Patient ID (optional)</span>
            <input
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              placeholder="e.g. P-2026-0042"
              className="mt-2 w-full rounded-lg border border-[var(--hairline)] px-4 py-3 text-sm outline-none focus:border-[var(--form-focus,#9b60aa)]"
            />
          </label>

          <label className="mt-6 block">
            <span className="text-sm font-medium">CT scan file</span>
            <div className="mt-2 flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[var(--hairline)] bg-[var(--pale-blue)] px-6 py-12 text-center">
              <Upload className="h-8 w-8 text-[var(--action-blue)]" />
              <p className="mt-3 text-sm text-[var(--body-muted)]">
                DICOM (.dcm), PNG, JPEG, or NIfTI
              </p>
              <input
                type="file"
                accept=".dcm,.dicom,.png,.jpg,.jpeg,.nii,.nii.gz"
                className="mt-4 text-sm"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
              {file && (
                <p className="mt-3 text-sm font-medium text-[var(--ink)]">{file.name}</p>
              )}
            </div>
          </label>

          {error && (
            <p className="mt-4 flex items-center gap-2 text-sm text-[var(--error)]">
              <AlertCircle className="h-4 w-4" /> {error}
            </p>
          )}

          <Button
            type="submit"
            className="mt-6 w-full"
            disabled={loading}
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Analyzing…
              </span>
            ) : (
              "Run AI analysis"
            )}
          </Button>
        </form>

        <div className="rounded-[22px] bg-[var(--deep-green)] p-8 text-white">
          <p className="font-mono text-xs uppercase tracking-widest text-white/50">
            Results
          </p>

          {!result && !loading && (
            <p className="mt-8 text-white/70">
              Upload a scan to see AI predictions, confidence scores, and
              recommendations.
            </p>
          )}

          {loading && !result && (
            <p className="mt-8 inline-flex items-center gap-2 text-white/70">
              <Loader2 className="h-4 w-4 animate-spin" /> Processing…
            </p>
          )}

          {result && (
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm text-white/60">{result.filename}</p>
                <p className="mt-1 text-xs text-white/40">
                  Processed in {result.processing_ms}ms
                </p>
              </div>

              {result.findings.map((finding) => (
                <div
                  key={finding.type}
                  className="rounded-lg border border-white/10 bg-black/20 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{finding.label}</p>
                      <p className="mt-2 text-sm text-white/70">{finding.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-sm">
                      {(finding.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))}

              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-white/50">
                  Recommendations
                </p>
                <ul className="mt-3 space-y-2">
                  {result.recommendations.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-white/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--coral-soft)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense fallback={<p className="px-6 py-12 text-center">Loading…</p>}>
      <AnalyzeContent />
    </Suspense>
  );
}
