// import { NextRequest, NextResponse } from "next/server";
// import { lookupNamaste } from "@/lib/mockData";


// export async function GET(req: NextRequest) {
// const { searchParams } = new URL(req.url);
// const code = searchParams.get("code");
// if (!code) return NextResponse.json({ error: "code required" }, { status: 400 });
// const concept = lookupNamaste(code);
// if (!concept) return NextResponse.json({ error: "unknown code in demo" }, { status: 404 });
// return NextResponse.json({
// resourceType: "Parameters",
// parameter: [
// { name: "name", valueString: concept.display },
// { name: "language", valueString: "en|hi" },
// { name: "display", valueString: concept.display },
// ]
// });
// }



// app/api/fhir/CodeSystem/$lookup/route.ts
import { NextRequest } from "next/server";
import { NAMASTE, TM2, MMS } from "@/lib/mockData"; // you already have these

type Concept = { system: string; code: string; display: string; hi?: string };

function pickSet(sys: string): Concept[] {
  if (sys.includes("/CodeSystem/namaste") || sys === "namaste") return NAMASTE as any;
  if (sys.includes("tm2")) return TM2 as any;
  if (sys.includes("mms")) return MMS as any;
  return [];
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const system = (searchParams.get("system") ?? "").trim();
  const code = (searchParams.get("code") ?? "").trim();

  if (!system || !code) {
    return Response.json(
      { issue: [{ severity: "error", diagnostics: "Query requires ?system=&code=" }] },
      { status: 400 }
    );
  }

  const hay = pickSet(system);
  const hit = hay.find((c) => c.code === code);

  if (!hit) {
    return Response.json(
      {
        resourceType: "Parameters",
        parameter: [{ name: "result", valueBoolean: false }],
      },
      { status: 200 }
    );
  }

  // FHIR-style Parameters response
  return Response.json({
    resourceType: "Parameters",
    parameter: [
      { name: "result", valueBoolean: true },
      { name: "name", valueString: hit.system.toUpperCase() },
      { name: "version", valueString: "demo-1" },
      { name: "display", valueString: hit.display },
      ...(hit.hi ? [{
        name: "designation",
        part: [
          { name: "language", valueCode: "hi" },
          { name: "value", valueString: hit.hi },
        ],
      }] : []),
      {
        name: "coding",
        valueCoding: {
          system:
            hit.system === "namaste"
              ? "https://pmc.ncbi.nlm.nih.gov/"
              : hit.system === "tm2"
              ? "http://id.who.int/icd/release/11/mms" // TM2 placeholder
              : "http://id.who.int/icd/release/11/mms",
          code: hit.code,
          display: hit.display,
        },
      },
    ],
  });
}
