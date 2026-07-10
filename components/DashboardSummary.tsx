"use client";

import { useEffect, useState } from "react";
import DashboardCard from "./DashboardCards";

export default function DashboardSummary() {
  const [data, setData] = useState<any>();

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setData);
  }, []);

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-5">
        <DashboardCard title="Revenue" value={`₹${data.revenue}`} />

        <DashboardCard title="Expenses" value={`₹${data.expenseTotal}`} />

        <DashboardCard title="Profit" value={`₹${data.profit}`} />

        <DashboardCard title="Orders" value={data.orders} />
      </div>

      <div className="grid md:grid-cols-5 gap-5">
        <DashboardCard title="Enquiries" value={data.totalEnquiries} />

        <DashboardCard title="Converted" value={data.converted} />

        <DashboardCard title="Design Pending" value={data.designPending} />

        <DashboardCard title="Approval Pending" value={data.approvalPending} />

        <DashboardCard title="Payment Pending" value={data.paymentPending} />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <DashboardCard title="Follow-Ups" value={data.followupPending} />

        <DashboardCard title="Conversion %" value={`${data.conversionRate}%`} />
      </div>

      <div className="bg-white rounded-xl shadow p-5">
        <h2 className="text-xl font-bold mb-4">Lead Sources</h2>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-pink-50 p-4 rounded-lg">
            <div className="text-gray-500">Instagram</div>

            <div className="text-3xl font-bold text-pink-600">
              {data.instagramLeads}
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="text-gray-500">WhatsApp</div>

            <div className="text-3xl font-bold text-green-600">
              {data.whatsappLeads}
            </div>
          </div>

          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="text-gray-500">References</div>

            <div className="text-3xl font-bold text-purple-600">
              {data.referralLeads}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
