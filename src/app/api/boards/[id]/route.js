import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/auth";
import { ObjectId } from "mongodb";

export async function DELETE(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { id } = await params;

    const client = await clientPromise;
    const db = client.db("taskmanager");

    // Board delete karo
    await db.collection("boards").deleteOne({
      _id: new ObjectId(id),
      userId: session.user.id,
    });

    // Us board ke saare tasks bhi delete karo
    await db.collection("tasks").deleteMany({
      boardId: id,
      userId: session.user.id,
    });

    return NextResponse.json({ message: "Board delete ho gaya" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}