import { NextRequest } from "next/server";
import { NAMASTE, TM2, MMS } from "@/lib/mockData";

const VERSIONS = {
  namaste: "2025-09-08",
  tm2: "2025-08-20",
  mms: "2025-08-20",
};

function pickSet(system: string) {
  if (system.includes("namaste")) return { data: NAMASTE, key: "namaste" };
  if (system.includes("tm2")) return { data: TM2, key: "tm2" };
  if (system.includes("mms")) return { data: MMS, key: "mms" };
  return { data: [], key: "unknown" };
}

export async function GET(req: NextRequest) {
  const u = new URL(req.url);
  const system = (u.searchParams.get("system") ?? "").toLowerCase();
  const code = (u.searchParams.get("code") ?? "").trim();
  const version = (u.searchParams.get("version") ?? "").trim(); // optional: lock to this

  if (!system || !code) {
    return Response.json(
      { issue: [{ severity: "error", diagnostics: "Required: ?system=&code[&version=]" }] },
      { status: 400 }
    );
  }

  const { data, key } = pickSet(system);
  const hit = (data as any[]).find((c) => c.code === code);
  const currentVersion = VERSIONS[key as keyof typeof VERSIONS];

  // If caller provided a version, enforce it
  const versionMatch = version ? version === currentVersion : true;

  return Response.json({
    resourceType: "Parameters",
    parameter: [
      { name: "result", valueBoolean: !!hit && versionMatch },
      { name: "message", valueString: !hit ? "Unknown code in this system." :
          !versionMatch ? `Version mismatch (client=${version || "unspecified"}, server=${currentVersion}).` :
          "Code is valid." },
      { name: "display", valueString: hit?.display ?? "" },
      { name: "system", valueUri: system },
      { name: "version", valueString: currentVersion },
      { name: "code", valueCode: code },
    ],
  });
}
