import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/auth";
import { ObjectId } from "mongodb";

// Task ka status update karna
export async function PATCH(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { id } = await params;
    const { status } = await request.json();

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const tasksCollection = db.collection("tasks");

    await tasksCollection.updateOne(
      { _id: new ObjectId(id), userId: session.user.id },
      { $set: { status } }
    );

    return NextResponse.json({ message: "Task update ho gaya" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}

// Task delete karna
export async function DELETE(request, { params }) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ message: "Login zaroori hai" }, { status: 401 });
    }

    const { id } = await params;

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const tasksCollection = db.collection("tasks");

    await tasksCollection.deleteOne({ _id: new ObjectId(id), userId: session.user.id });

    return NextResponse.json({ message: "Task delete ho gaya" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error aaya", error: error.message }, { status: 500 });
  }
}