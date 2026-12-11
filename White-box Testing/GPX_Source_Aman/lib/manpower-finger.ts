export type ManpowerFingerByMachine = {
  bc: string;
  gp1: string;
  gp3: string;
  inferredFromSite: boolean;
};

// Keep the source's combined Finger ID intact. Only split it for display/export.
export function splitManpowerFinger(value: unknown, site: unknown): ManpowerFingerByMachine {
  const result: ManpowerFingerByMachine = { bc: "", gp1: "", gp3: "", inferredFromSite: false };
  const raw = String(value ?? "").trim();
  if (!raw) return result;

  const ids: Record<"bc" | "gp1" | "gp3", Set<string>> = {
    bc: new Set<string>(),
    gp1: new Set<string>(),
    gp3: new Set<string>(),
  };
  let hasMachineLabels = false;

  for (const part of raw.split("|")) {
    const match = part.trim().match(/^(BC|BATU\s*CEPER|GP\s*1|GP\s*3)\s*:\s*(.+)$/i);
    if (!match) continue;
    hasMachineLabels = true;
    const normalizedLabel = match[1].replace(/\s+/g, "").toUpperCase();
    const machine: "bc" | "gp1" | "gp3" =
      normalizedLabel === "BC" || normalizedLabel === "BATUCEPER" ? "bc"
        : normalizedLabel === "GP1" ? "gp1" : "gp3";
    for (const id of match[2].split(",").map((item) => item.trim()).filter(Boolean)) {
      ids[machine].add(id);
    }
  }

  if (hasMachineLabels) {
    result.bc = [...ids.bc].join(", ");
    result.gp1 = [...ids.gp1].join(", ");
    result.gp3 = [...ids.gp3].join(", ");
    return result;
  }

  // Old Supabase records may contain a numeric ID without a machine label.
  // Show it in the employee's site column, without claiming device verification.
  if (!/^\d+(?:\s*,\s*\d+)*$/.test(raw)) return result;
  const warehouse = String(site ?? "").toUpperCase();
  if (/\bGP\s*1\b/.test(warehouse)) result.gp1 = raw;
  else if (/\bGP\s*3\b/.test(warehouse)) result.gp3 = raw;
  else if (/\b(?:BATU\s*CEPER|BC)\b/.test(warehouse)) result.bc = raw;
  result.inferredFromSite = Boolean(result.bc || result.gp1 || result.gp3);
  return result;
}
