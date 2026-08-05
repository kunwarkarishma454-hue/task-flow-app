import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("taskmanager");

    return NextResponse.json({
      message: "Database se connection ho gaya! ✅",
      success: true,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Connection fail hua ❌",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
