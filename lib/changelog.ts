export type Change = {
  version: string;            // e.g., "2025-09-08"
  date: string;               // ISO date
  system: "namaste" | "tm2" | "mms";
  notes: string[];
};

export const CHANGELOG: Change[] = [
  {
    version: "2025-09-08",
    date: "2025-09-08",
    system: "namaste",
    notes: [
      "Refreshed 124 terms; added HI designations for 32 entries.",
      "Flagged 6 mappings for clinical review (equivalence=relatedto).",
    ],
  },
  {
    version: "2025-08-20",
    date: "2025-08-20",
    system: "tm2",
    notes: ["WHO TM2 sync; added 18 new patterns; corrected 3 displays."],
  },
];
