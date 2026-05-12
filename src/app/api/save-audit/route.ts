import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabase";
import { v4 as uuid } from "uuid";

export async function POST(req: Request) {
  const body = await req.json();

  const id = uuid();

  await supabase.from("audits").insert({
    id,
    data: body,
    total_savings: body.totalMonthlySavings,
  });

  return NextResponse.json({ id });
}