import { NextRequest, NextResponse } from "next/server";
import { NAMASTE, TM2, MMS } from "@/lib/mockData";


export async function POST(req: NextRequest) {
const { patient, namaste, icd11 } = await req.json().catch(() => ({}));
if (!patient || !namaste || !icd11) return NextResponse.json({ error: "patient, namaste, icd11 required" }, { status: 400 });


const n = NAMASTE.find(x => x.code === namaste);
const i = [...TM2, ...MMS].find(x => x.code === icd11);
if (!n) return NextResponse.json({ error: "Unknown NAMASTE in demo" }, { status: 400 });
if (!i) return NextResponse.json({ error: "Unknown ICD-11 in demo" }, { status: 400 });


const bundle = {
resourceType: "Bundle",
type: "transaction",
entry: [
{
resource: {
resourceType: "Condition",
code: {
coding: [
{ system: "https://terminology.example.gov.in/CodeSystem/namaste", code: n.code, display: n.display },
{ system: i.system === "tm2" ? "http://id.who.int/icd/release/11/mms" : "http://id.who.int/icd/release/11/mms", code: i.code, display: i.display }
],
text: `${n.display} (mapped)`
},
subject: { reference: `Patient/${patient}` },
recordedDate: new Date().toISOString()
},
request: { method: "POST", url: "Condition" }
}
]
};


const audit = {
resourceType: "AuditEvent",
action: "E",
outcome: "0",
recorded: new Date().toISOString(),
agent: [{ who: { identifier: { system: "https://abdm.gov.in/abha", value: patient } }, requestor: true }],
entity: [{ what: { reference: "ConceptMap/namaste-to-icd11" }, detail: [{ type: "param", valueString: `code=${n.code}` }] }]
};


return NextResponse.json({ ok: true, bundle, audit });
}