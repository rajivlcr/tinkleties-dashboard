import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";

import Order from "@/models/Order";
import Expense from "@/models/Expense";
import Enquiry from "@/models/Enquiry";

export async function GET() {
  await connectDB();

  const orders = await Order.find();

  const expenses = await Expense.find();

  const enquiries = await Enquiry.find();

  const revenue = orders.reduce(
    (sum, order) =>
      sum + (order.sellingPrice || 0) + (order.shippingCharges || 0),
    0,
  );

  const expenseTotal = expenses.reduce(
    (sum, expense) => sum + (expense.amount || 0),
    0,
  );

  const profit = revenue - expenseTotal;

  const designPending = enquiries.filter(
    (e) => e.status === "Design Pending",
  ).length;

  const approvalPending = enquiries.filter(
    (e) => e.status === "Customer Approval Pending",
  ).length;

  const paymentPending = enquiries.filter(
    (e) => e.status === "Payment Pending",
  ).length;

  const followupPending = enquiries.filter(
    (e) => e.status === "Follow-up Pending",
  ).length;

  const totalEnquiries = enquiries.length;

  const converted = enquiries.filter((e) => e.status === "Converted").length;

  const pendingFollowups = enquiries.filter(
    (e) => e.status === "Follow-up Pending",
  ).length;

  const conversionRate =
    totalEnquiries > 0 ? ((converted / totalEnquiries) * 100).toFixed(1) : 0;

  const instagramLeads = enquiries.filter(
    (e) => e.source === "Instagram",
  ).length;

  const whatsappLeads = enquiries.filter((e) => e.source === "WhatsApp").length;

  const referralLeads = enquiries.filter(
    (e) => e.source === "Reference",
  ).length;

  return NextResponse.json({
    revenue,
    expenseTotal,
    profit,
    orders: orders.length,

    totalEnquiries,

    converted,

    designPending,

    approvalPending,

    paymentPending,

    followupPending,

    conversionRate,

    instagramLeads,

    whatsappLeads,

    referralLeads,
  });
}
