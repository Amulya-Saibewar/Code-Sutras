import { NextRequest, NextResponse } from "next/server";
import { search } from "@/lib/mockData";


export async function GET(req: NextRequest) {
const { searchParams } = new URL(req.url);
const text = searchParams.get("text") || "";
const systems = (searchParams.get("systems") || "namaste,tm2,mms").split(",").map(s=>s.trim()).filter(Boolean) as any;


if (!text.trim()) return NextResponse.json({ error: "text required" }, { status: 400 });


const contains = search(text, systems).slice(0, 10).map(x => ({ system: x.system, code: x.code, display: x.display }));
return NextResponse.json({ resourceType: "ValueSet", expansion: { contains } });
}