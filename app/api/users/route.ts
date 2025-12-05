import { NextResponse } from "next/server";

export async function GET() {
  const users = [
    { id: 1, name: "Ali", email: "ali@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" },
    { id: 3, name: "Reham", email: "reham@example.com" },
    { id: 4, name: "Mina", email: "mina@example.com" },
  ];

  return NextResponse.json(users);
}
