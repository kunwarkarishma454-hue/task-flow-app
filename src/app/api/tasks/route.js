import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/auth";
import { ObjectId } from "mongodb";

// Naya task banane ke liye
export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { title, boardId } = await request.json();

    if (!title || !boardId) {
      return NextResponse.json({ message: "Task ka naam aur board zaroori hai" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const tasksCollection = db.collection("tasks");

    const result = await tasksCollection.insertOne({
      title,
      boardId,
      status: "todo",
      userId: session.user.id,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Task ban gaya!", taskId: result.insertedId },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}

// Ek board ke saare tasks fetch karne ke liye
export async function GET(request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const boardId = searchParams.get("boardId");

    if (!boardId) {
      return NextResponse.json({ message: "boardId zaroori hai" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const tasksCollection = db.collection("tasks");

    const tasks = await tasksCollection
      .find({ boardId, userId: session.user.id })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ tasks }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}