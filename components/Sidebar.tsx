"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  ShoppingBag,
  Receipt,
  Users,
  BarChart3,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-xl min-h-screen p-5">
      <h1 className="text-3xl font-bold text-pink-600 mb-8">🎀 TinkleTies</h1>

      <nav className="space-y-2">
        <Link
          href="/"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-pink-100"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          href="/enquiries"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-purple-100"
        >
          <Users size={18} />
          Enquiries
        </Link>

        <Link
          href="/orders"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-pink-100"
        >
          <ShoppingBag size={18} />
          Orders
        </Link>

        <Link
          href="/expenses"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-100"
        >
          <Receipt size={18} />
          Expenses
        </Link>
        <Link
          href="/followups"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-yellow-100"
        >
          📞 Follow-Ups
        </Link>

        <Link
          href="/reports"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-100"
        >
          <BarChart3 size={18} />
          Reports
        </Link>
      </nav>
    </aside>
  );
}
