import { NextRequest, NextResponse } from "next/server";
import { translate } from "@/lib/mockData";


export async function POST(req: NextRequest) {
const body = await req.json().catch(() => ({}));
const code: string | undefined = body.code;
if (!code) return NextResponse.json({ error: "code required" }, { status: 400 });


const matches = [
...translate(code, "tm2"),
...translate(code, "mms"),
];


return NextResponse.json({
resourceType: "Parameters",
parameter: [
{ name: "result", valueBoolean: matches.length > 0 },
...matches.map(m => ({ name: "match", part: [ { name: "equivalence", valueCode: m.equivalence }, { name: "concept", valueCoding: { system: m.concept.system, code: m.concept.code, display: m.concept.display } } ] }))
]
});
}