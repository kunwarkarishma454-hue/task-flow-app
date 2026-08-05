import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";  // this is the MongoDB client promise to connect to the database
import { auth } from "@/auth";

// Naya board banane ke liye
export async function POST(request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { title } = await request.json();

    if (!title) {
      return NextResponse.json({ message: "Board ka naam do" }, { status: 400 });
    }

    const client = await clientPromise; // database se connect krne k liye
    const db = client.db("taskmanager"); // database ka naam "taskmanager" hai
    const boardsCollection = db.collection("boards"); // ye collection ka naam "boards" hai

    const result = await boardsCollection.insertOne({
      title,
      userId: session.user.id,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Board ban gaya!", boardId: result.insertedId },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}

// Saare boards fetch karne ke liye (sirf us user ke)
export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const boardsCollection = db.collection("boards");

    const boards = await boardsCollection
      .find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ boards }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}