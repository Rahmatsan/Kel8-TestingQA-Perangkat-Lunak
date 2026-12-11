export type AnalyticsTone = "good" | "watch" | "risk" | "info" | "muted";
export type MetricDirection = "higher" | "lower" | "neutral";
export type MetricAssessment = { tone: AnalyticsTone; label: string; detail: string; progress?: number };
export const metricToneColor = (tone: AnalyticsTone) => ({ good: "#15977f", watch: "#be9140", risk: "#cc6078", info: "#3875e8", muted: "#96a3b6" })[tone];
export const isMetric = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const number = (value: number) => value.toLocaleString("id-ID", { maximumFractionDigits: 2 });

/** Display-only parser: Indonesian numbers and the API's dot-decimal percent labels. */
export function localizedMetric(value: string | null | undefined): number | null {
  const percentLabel = /%\s*$/.test(String(value ?? ""));
  const raw = String(value ?? "").trim().replace(/%\s*$/, "").replace(/\s/g, "");
  if (!/^-?\d[\d.,]*$/.test(raw)) return null;
  const parsed = Number(percentLabel && !raw.includes(",") ? raw : raw.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(parsed) ? parsed : null;
}

export function compareMetric(value: number | null | undefined, previous: number | null | undefined,
  direction: MetricDirection = "neutral", unit: "percent" | "points" | "absolute" = "percent"): MetricAssessment {
  if (!isMetric(value) || !isMetric(previous)) return { tone: "muted", label: "Belum ada pembanding", detail: "Perbandingan membutuhkan dua periode yang berdata." };
  const delta = value - previous;
  if (Math.abs(delta) < 0.000001) return { tone: "muted", label: "→ Tetap", detail: "Tidak berubah dibanding periode sebelumnya." };
  const movement = delta > 0 ? "Naik" : "Turun";
  const amount = unit === "percent" && previous !== 0 ? Math.abs(delta / previous * 100) : Math.abs(delta);
  const suffix = unit === "points" ? " poin" : unit === "percent" && previous !== 0 ? "%" : "";
  const label = `${delta > 0 ? "↑" : "↓"} ${number(amount)}${suffix}${previous === 0 && unit === "percent" ? " dari 0" : ""}`;
  const improved = direction === "higher" ? delta > 0 : delta < 0;
  return { tone: direction === "neutral" ? "info" : improved ? "good" : "risk", label,
    detail: `${movement} ${number(amount)}${suffix} dibanding periode sebelumnya (${number(previous)} → ${number(value)}).${direction === "neutral" ? " Warna menunjukkan perubahan volume, bukan penilaian target." : ""}` };
}

/** Only call with a target already defined by the report. */
export function targetMetric(value: number | null | undefined, target: number): MetricAssessment {
  if (!isMetric(value) || !isMetric(target) || target <= 0) return { tone: "muted", label: "Data belum tersedia", detail: "Pencapaian target belum dapat dihitung." };
  const progress = value / target * 100;
  return { tone: progress >= 100 ? "good" : progress >= 80 ? "watch" : "risk",
    label: progress >= 100 ? "✓ Target tercapai" : progress >= 80 ? "◷ Mendekati target" : "↓ Di bawah target",
    detail: `${number(progress)}% dari target ${number(target)}. Hijau ≥100%; amber 80–<100%; merah <80% target.`, progress };
}

export function barPercent(value: number | null | undefined, maximum: number): number {
  return isMetric(value) && isMetric(maximum) && maximum > 0 ? Math.min(100, Math.max(0, value / maximum * 100)) : 0;
}

export function previousMetric(values: (number | null | undefined)[], index: number): number | null {
  for (let i = index - 1; i >= 0; i--) if (isMetric(values[i])) return values[i] as number;
  return null;
}
