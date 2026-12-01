import { NextRequest, NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase/client";

export async function POST(request: NextRequest) {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ recorded: false, reason: "unconfigured" });
  }

  try {
    const body = await request.json();
    const pagePath = String(body?.pagePath || "/").slice(0, 200);
    const visitorId = body?.visitorId
      ? String(body.visitorId).slice(0, 64)
      : null;

    if (pagePath.startsWith("/admin")) {
      return NextResponse.json({ recorded: false });
    }

    await supabase.from("visitor_events").insert({
      page_path: pagePath,
      visitor_id: visitorId,
      event_type: "page_view",
    });

    return NextResponse.json({ recorded: true });
  } catch {
    return NextResponse.json({ recorded: false }, { status: 400 });
  }
}
