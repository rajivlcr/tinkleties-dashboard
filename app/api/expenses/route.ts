import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Expense from "@/models/Expense";

export async function GET() {
  await connectDB();

  const expenses = await Expense.find().sort({
    createdAt: -1,
  });

  return NextResponse.json(expenses);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const expense = await Expense.create(body);

  return NextResponse.json(expense);
}
