import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Check karo saari fields aayi hain ya nahi
    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Saari fields bharna zaroori hai" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("taskmanager");
    const usersCollection = db.collection("users");

    // Check karo email already to use nahi ho raha
    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: "Ye email already registered hai" },
        { status: 400 }
      );
    }

    // Password ko hash (scramble) karo
    const hashedPassword = await bcrypt.hash(password, 10);

    // Naya user database me save karo
    await usersCollection.insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Account ban gaya! ✅" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Kuch error aaya", error: error.message },
      { status: 500 }
    );
  }
}