import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export async function GET() {
  await connectDB();

  const enquiries = await Enquiry.find().sort({
    createdAt: -1,
  });

  return NextResponse.json(enquiries);
}

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const enquiry = await Enquiry.create(body);

  return NextResponse.json(enquiry);
}
