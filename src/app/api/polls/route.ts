import { NextRequest, NextResponse } from "next/server";

// In-memory poll store (replace with Supabase for persistence)
const polls: Record<string, number[]> = {
  "ge-1": [0, 0, 0], // [win, draw, loss]
  "ge-3": [0, 0, 0],
  "ge-5": [0, 0, 0],
};

export async function GET() {
  return NextResponse.json({ polls });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { matchId, vote } = body as { matchId: string; vote: number };

  if (!polls[matchId]) polls[matchId] = [0, 0, 0];
  if (vote >= 0 && vote <= 2) {
    polls[matchId][vote]++;
  }

  return NextResponse.json({ polls });
}
