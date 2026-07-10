import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Enquiry from "@/models/Enquiry";

export async function GET(req: Request, { params }: any) {
  await connectDB();

  const enquiry = await Enquiry.findById(params.id);

  return NextResponse.json(enquiry);
}

export async function PUT(req: Request, { params }: any) {
  await connectDB();

  const body = await req.json();

  const enquiry = await Enquiry.findByIdAndUpdate(params.id, body, {
    new: true,
  });

  return NextResponse.json(enquiry);
}

export async function DELETE(req: Request, { params }: any) {
  await connectDB();

  await Enquiry.findByIdAndDelete(params.id);

  return NextResponse.json({
    success: true,
  });
}
