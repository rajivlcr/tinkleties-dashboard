import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET() {
  await connectDB();

  const orders = await Order.find();

  const report: any = {};

  orders.forEach((order) => {
    const product = order.productCategory;

    if (!report[product]) {
      report[product] = 0;
    }

    report[product] += order.sellingPrice || 0;
  });

  return NextResponse.json(report);
}
