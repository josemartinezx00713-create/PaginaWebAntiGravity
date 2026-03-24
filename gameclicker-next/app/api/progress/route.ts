import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = db.read();
    let progress = data.progress.find((p: any) => p.userId === session.user.id);
    
    if (!progress) {
      progress = {
        userId: session.user.id,
        xp: "0",
        totalClicks: "0",
        items: {},
        achievements: []
      };
      data.progress.push(progress);
      db.write(data);
    }

    return NextResponse.json(progress);
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updateData = await req.json();
    const data = db.read();
    const index = data.progress.findIndex((p: any) => p.userId === session.user.id);

    const updatedProgress = {
      userId: session.user.id,
      xp: updateData.xp || "0",
      autoCount: updateData.autoCount || 0,
      autoGen: updateData.autoGen || 0,
      mouseLevel: updateData.mouseLevel || 0,
      mousePower: updateData.mousePower || 1,
      boostBought: updateData.boostBought || false,
      totalClicks: updateData.totalClicks || "0",
      items: updateData.items || {},
      achievements: updateData.achievements || []
    };

    if (index >= 0) {
      data.progress[index] = updatedProgress;
    } else {
      data.progress.push(updatedProgress);
    }

    db.write(data);

    return NextResponse.json({ success: true, xp: updatedProgress.xp });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
