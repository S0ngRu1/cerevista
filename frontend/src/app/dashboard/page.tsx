"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, FileImage } from "lucide-react";

import { Button } from "@/components/ui/button";
import { listScans, type ScanSummary } from "@/lib/api";

export default function DashboardPage() {
  const [scans, setScans] = useState<ScanSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listScans()
      .then(setScans)
      .catch(() => setError("Unable to load scans. Is the backend running on port 8000?"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
            Dashboard
          </p>
          <h1 className="font-display mt-2 text-4xl tracking-tight text-[var(--ink)]">
            CT Analysis Workspace
          </h1>
          <p className="mt-2 text-[var(--body-muted)]">
            Review recent scans, confidence scores, and clinical recommendations.
          </p>
        </div>
        <Button href="/analyze">New analysis</Button>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total scans" value={String(scans.length)} />
        <StatCard label="Avg. processing" value="~420ms" />
        <StatCard label="Active modules" value="LVO · ICH" />
      </div>

      <section className="mt-12 overflow-hidden rounded-[22px] border border-[var(--card-border)] bg-white">
        <div className="border-b border-[var(--hairline)] px-6 py-4">
          <h2 className="text-lg font-medium">Recent analyses</h2>
        </div>

        {loading && (
          <p className="px-6 py-12 text-center text-[var(--muted)]">Loading scans…</p>
        )}

        {error && (
          <p className="px-6 py-12 text-center text-[var(--error)]">{error}</p>
        )}

        {!loading && !error && scans.length === 0 && (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <FileImage className="h-10 w-10 text-[var(--muted)]" />
            <p className="mt-4 text-[var(--body-muted)]">No scans yet. Upload your first CT.</p>
            <Button href="/analyze" className="mt-6">
              Analyze CT
            </Button>
          </div>
        )}

        {!loading && !error && scans.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--pale-blue)] text-[var(--slate)]">
                <tr>
                  <th className="px-6 py-3 font-medium">File</th>
                  <th className="px-6 py-3 font-medium">Finding</th>
                  <th className="px-6 py-3 font-medium">Confidence</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium" />
                </tr>
              </thead>
              <tbody>
                {scans.map((scan) => (
                  <tr key={scan.id} className="border-t border-[var(--hairline)]">
                    <td className="px-6 py-4 font-medium">{scan.filename}</td>
                    <td className="px-6 py-4">{scan.primary_finding ?? "—"}</td>
                    <td className="px-6 py-4">
                      {scan.confidence != null
                        ? `${(scan.confidence * 100).toFixed(1)}%`
                        : "—"}
                    </td>
                    <td className="px-6 py-4 text-[var(--muted)]">
                      {new Date(scan.created_at).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/analyze?scan=${scan.id}`}
                        className="inline-flex items-center gap-1 text-[var(--action-blue)] hover:underline"
                      >
                        View <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-[var(--soft-stone)] p-6">
      <p className="text-sm text-[var(--muted)]">{label}</p>
      <p className="font-display mt-2 text-3xl tracking-tight">{value}</p>
    </div>
  );
}
