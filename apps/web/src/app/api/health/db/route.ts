import { NextResponse } from "next/server";
import { pingDatabase } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const result = await pingDatabase();
  if (!result.ok) {
    return NextResponse.json({ status: "error", database: result }, { status: 503 });
  }
  return NextResponse.json({ status: "ok", database: { connected: true } });
}
