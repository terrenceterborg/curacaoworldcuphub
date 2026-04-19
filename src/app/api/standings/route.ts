import { NextResponse } from "next/server";
import { GROUP_E_FIXTURES, GROUP_E_STANDINGS } from "@/lib/data/fixtures";

export const runtime = "nodejs";
export const revalidate = 300; // 5 minutes

export async function GET() {
  // Try API-Football if key is available
  const apiKey = process.env.RAPIDAPI_KEY;
  if (apiKey) {
    try {
      const res = await fetch(
        "https://api-football-v1.p.rapidapi.com/v3/standings?league=1&season=2026",
        {
          headers: {
            "X-RapidAPI-Key": apiKey,
            "X-RapidAPI-Host": "api-football-v1.p.rapidapi.com",
          },
          next: { revalidate: 300 },
        }
      );
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({ source: "live", data });
      }
    } catch {
      // fall through to static
    }
  }

  // Return static fallback
  return NextResponse.json({
    source: "static",
    fixtures: GROUP_E_FIXTURES,
    standings: GROUP_E_STANDINGS,
  });
}
