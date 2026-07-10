"use client";

import { useEffect, useState } from "react";

export default function ReportsPage() {
  const [data, setData] = useState<any>();

  useEffect(() => {
    fetch("/api/reports/products")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-5">Product Revenue Report</h1>

      {data &&
        Object.entries(data).map(([key, value]: any) => (
          <div key={key} className="bg-white p-4 rounded shadow mb-3">
            {key} — ₹{value}
          </div>
        ))}
    </main>
  );
}
