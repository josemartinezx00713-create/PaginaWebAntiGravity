import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = db.read();
    
    // Sort by BigInt XP descending
    const sorted = [...data.progress].sort((a: any, b: any) => {
      const bnA = BigInt(a.xp || "0");
      const bnB = BigInt(b.xp || "0");
      return bnA > bnB ? -1 : (bnA < bnB ? 1 : 0);
    });

    const top50 = sorted.slice(0, 50);

    const formatted = top50.map((p: any) => {
      const user = data.users.find((u: any) => u.id === p.userId);
      return {
        id: p.userId,
        name: user?.name || user?.email?.split('@')[0] || "Unknown Player",
        xp: p.xp,
        totalClicks: p.totalClicks
      };
    });

    return NextResponse.json(formatted);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
