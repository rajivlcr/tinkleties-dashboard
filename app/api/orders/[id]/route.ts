import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function DELETE(req: Request, { params }: any) {
  await connectDB();

  await Order.findByIdAndDelete(params.id);

  return NextResponse.json({
    success: true,
  });
}

export async function PUT(req: Request, { params }: any) {
  await connectDB();

  const body = await req.json();

  const order = await Order.findByIdAndUpdate(params.id, body, {
    new: true,
  });

  return NextResponse.json(order);
}
