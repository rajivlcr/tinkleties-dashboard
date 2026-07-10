import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function PUT(req: Request, { params }: any) {
  try {
    await connectDB();

    const body = await req.json();

    const order = await Order.findByIdAndUpdate(
      params.id,
      {
        status: body.status,
      },
      {
        new: true,
      },
    );

    return NextResponse.json(order);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to update status",
      },
      {
        status: 500,
      },
    );
  }
}
