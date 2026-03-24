import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password required" }, { status: 400 });
    }

    const data = db.read();
    const existingUser = data.users.find((u: any) => u.email === email);
    
    if (existingUser) {
      return NextResponse.json({ message: "Email already taken" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password: hashedPassword
    };

    data.users.push(newUser);
    
    // Create initial progress
    data.progress.push({
      userId: newUser.id,
      xp: "0",
      autoCount: 0,
      autoGen: 0,
      mouseLevel: 0,
      mousePower: 1,
      boostBought: false,
      totalClicks: "0",
      items: {},
      achievements: []
    });

    db.write(data);

    return NextResponse.json({ message: "User created", user: { id: newUser.id, email: newUser.email } }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Internal error", error: String(error) }, { status: 500 });
  }
}
