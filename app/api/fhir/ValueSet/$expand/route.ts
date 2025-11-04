import { NextRequest, NextResponse } from "next/server";
import { search } from "@/lib/mockData";


export async function GET(req: NextRequest) {
const { searchParams } = new URL(req.url);
const filter = searchParams.get("filter") || "";
const contains = search(filter, ["namaste"]).map(x => ({ system: "https://terminology.example.gov.in/CodeSystem/namaste", code: x.code, display: x.display }));
return NextResponse.json({ resourceType: "ValueSet", expansion: { contains } });
}