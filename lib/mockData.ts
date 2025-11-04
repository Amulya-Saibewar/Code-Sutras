// Curated demo concepts (EN/HI) and mappings.
export type DemoCode = {
  system: "namaste" | "tm2" | "mms";
  code: string;
  display: string;
  hi?: string; // hindi
};

export const NAMASTE: DemoCode[] = [
  { system: "namaste", code: "NAM-AYU-000123", display: "Amavata", hi: "आमवात" },
  { system: "namaste", code: "NAM-AYU-000045", display: "Jwara", hi: "ज्वर" },
  { system: "namaste", code: "NAM-AYU-000301", display: "Sandhivata", hi: "सन्धिवात" },
  { system: "namaste", code: "NAM-SID-000210", display: "Kaamalai (Jaundice)", hi: "कामला" }
];

// Minimal ICD-11 targets (placeholders for demo)
export const TM2: DemoCode[] = [
  { system: "tm2", code: "XM0001", display: "TM2: Ama accumulation disorder" },
  { system: "tm2", code: "XM0002", display: "TM2: Fever pattern" },
  { system: "tm2", code: "XM0003", display: "TM2: Joint pain pattern" },
  { system: "tm2", code: "XM0004", display: "TM2: Liver-heat pattern" }
];

export const MMS: DemoCode[] = [
  { system: "mms", code: "FA01.01", display: "Rheumatoid arthritis" },
  { system: "mms", code: "1A00", display: "Fever of unknown origin" },
  { system: "mms", code: "FA23.10", display: "Osteoarthritis of knee" },
  { system: "mms", code: "DB90", display: "Viral hepatitis, unspecified" }
];

// ConceptMap (very small, curated for demo only)
export const MAP: Record<
  string,
  { tm2?: string; mms?: string; eq?: "equivalent" | "narrower" | "wider" | "relatedto" }
> = {
  "NAM-AYU-000123": { tm2: "XM0001", mms: "FA01.01", eq: "relatedto" }, // Amavata ↔ RA (related)
  "NAM-AYU-000045": { tm2: "XM0002", eq: "relatedto" },                  // Jwara ↔ Fever pattern
  "NAM-AYU-000301": { tm2: "XM0003", mms: "FA23.10", eq: "narrower" },    // Sandhivata ↔ OA (narrower)
  "NAM-SID-000210": { tm2: "XM0004", mms: "DB90", eq: "relatedto" }
};

export function search(text: string, systems: Array<"namaste" | "tm2" | "mms">) {
  const q = text.trim().toLowerCase(); // ✅ fixed
  const hay: DemoCode[] = [
    ...(systems.includes("namaste") ? NAMASTE : []),
    ...(systems.includes("tm2") ? TM2 : []),
    ...(systems.includes("mms") ? MMS : [])
  ];
  return hay.filter(
    (x) =>
      x.display.toLowerCase().includes(q) ||
      x.code.toLowerCase().includes(q) ||
      (x.hi?.includes(text))
  );
}

export function lookupNamaste(code: string) {
  return NAMASTE.find((x) => x.code === code) || null;
}

export function translate(code: string, target: "tm2" | "mms") {
  const map = MAP[code];
  if (!map) return [];
  const targetCode = map[target];
  if (!targetCode) return [];
  const bank = target === "tm2" ? TM2 : MMS;
  const hit = bank.find((x) => x.code === targetCode);
  if (!hit) return [];
  return [{ equivalence: map.eq ?? "relatedto", concept: hit }];
}
