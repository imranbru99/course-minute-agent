import Link from "next/link";
import { bandLabel } from "@/lib/copy";
import { errorText, one, sentenceNote } from "@/lib/format";

export function Flash({ query }: { query: Record<string, string | string[] | undefined> }) {
  const saved = one(query.saved);
  const error = errorText(one(query.error));
  const processed = one(query.processed);
  if (!saved && !error && !processed) return null;
  return (
    <div className={error ? "error" : "ok"} role="status">
      {error ? <p style={{ margin: 0 }}>{error}</p> : null}
      {saved ? <p style={{ margin: 0 }}>Saved.</p> : null}
      {processed ? (
        <p style={{ margin: error || saved ? "0.35rem 0 0" : 0 }}>
          Jobs processed {processed}, completed {one(query.completed) || "0"}, failed {one(query.failed) || "0"}.
        </p>
      ) : null}
    </div>
  );
}

export function MinuteBar({ raw, required, label }: { raw: number; required: number; label?: string }) {
  const scale = Math.max(required, raw, 1);
  const fill = Math.min(100, (raw / scale) * 100);
  const mark = Math.min(100, (required / scale) * 100);
  return (
    <div className="copper-track" role="img" aria-label={label ?? `${raw} minutes logged, ${required} required`}>
      <span className="copper-fill" style={{ width: `${fill}%` }} />
      <span className="copper-need" style={{ left: `calc(${mark}% - 1px)` }} />
    </div>
  );
}

export function CourseChip({
  filing,
  filedPercent,
  overRequired,
}: {
  filing: string;
  filedPercent: number | null;
  overRequired: boolean;
}) {
  const label = bandLabel(filing, filedPercent, overRequired);
  const tone = !filing ? "chip-open" : overRequired ? "chip-over" : filedPercent === 100 ? "chip-met" : "chip-short";
  return <span className={`chip ${tone}`}>{label}</span>;
}

export function FiledSentence({
  filing,
  rawMinutes,
  requiredMinutes,
  rawPercent,
}: {
  filing: string;
  rawMinutes: number;
  requiredMinutes: number;
  rawPercent: number | null;
}) {
  return (
    <div>
      <p className="pct-label">COURSE_PCT</p>
      <p className="filed-line">{filing || "Not filed yet"}</p>
      <p className="muted small">{sentenceNote(rawMinutes, requiredMinutes, filing, rawPercent)}</p>
    </div>
  );
}

export function Disclaimer() {
  return (
    <p className="muted small">
      Course Minute records minutes you type. It does not issue a certificate, connect to a learning system, send email,
      or take payment. <Link href="/disclaimer">Read the boundary</Link>.
    </p>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Empty({ children }: { children: string }) {
  return <p className="panel">{children}</p>;
}
