"use client";

import { useEffect, useState } from "react";

export default function FollowupsPage() {
  const [enquiries, setEnquiries] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/enquiries")
      .then((res) => res.json())
      .then(setEnquiries);
  }, []);

  const today = new Date();

  const overdue = enquiries.filter(
    (e) =>
      e.followUpDate &&
      new Date(e.followUpDate) < today &&
      e.status !== "Converted",
  );

  const todaysFollowups = enquiries.filter((e) => {
    if (!e.followUpDate) return false;

    const followDate = new Date(e.followUpDate);

    return (
      followDate.toDateString() === today.toDateString() &&
      e.status !== "Converted"
    );
  });

  const upcoming = enquiries.filter((e) => {
    if (!e.followUpDate) return false;

    const followDate = new Date(e.followUpDate);

    return followDate > today && e.status !== "Converted";
  });

  function Section({ title, data, color }: any) {
    return (
      <div className={`bg-white rounded-xl shadow p-5 border-l-4 ${color}`}>
        <h2 className="text-xl font-bold mb-4">
          {title} ({data.length})
        </h2>

        {data.length === 0 ? (
          <p className="text-gray-500">No follow-ups</p>
        ) : (
          <div className="space-y-3">
            {data.map((item: any) => (
              <div key={item._id} className="border rounded-lg p-3">
                <div className="font-semibold">{item.customerName}</div>

                <div className="text-sm text-gray-500">{item.phoneNumber}</div>

                <div className="mt-1">{item.product}</div>

                <div className="text-purple-600 font-medium">
                  ₹{item.quotedAmount}
                </div>

                <div className="text-sm">Status: {item.status}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-purple-600">
        📞 Follow-Up Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Section title="🔴 Overdue" data={overdue} color="border-red-500" />

        <Section
          title="🟡 Today"
          data={todaysFollowups}
          color="border-yellow-500"
        />

        <Section title="🟢 Upcoming" data={upcoming} color="border-green-500" />
      </div>
    </main>
  );
}
