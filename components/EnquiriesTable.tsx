"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function EnquiriesTable() {
  const [enquiries, setEnquiries] = useState<any[]>([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [sourceFilter, setSourceFilter] = useState("All");

  const [productFilter, setProductFilter] = useState("All");

  async function loadData() {
    const res = await fetch("/api/enquiries");

    const data = await res.json();

    setEnquiries(data);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function deleteEnquiry(id: string) {
    if (!confirm("Delete enquiry?")) return;

    await fetch(`/api/enquiries/${id}`, {
      method: "DELETE",
    });

    loadData();
  }

  async function convertToOrder(id: string) {
    if (!confirm("Convert this enquiry to an order?")) return;

    await fetch(`/api/enquiries/${id}/convert`, {
      method: "POST",
    });

    alert("Order created successfully");

    loadData();
  }

  async function updateStatus(enquiry: any, status: string) {
    await fetch(`/api/enquiries/${enquiry._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...enquiry,
        status,
      }),
    });

    loadData();
  }

  const today = new Date();

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesSearch =
      e.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      e.phoneNumber?.includes(search);

    const matchesStatus = statusFilter === "All" || e.status === statusFilter;

    const matchesSource = sourceFilter === "All" || e.source === sourceFilter;

    const matchesProduct =
      productFilter === "All" || e.product === productFilter;

    return matchesSearch && matchesStatus && matchesSource && matchesProduct;
  });

  return (
    <div className="bg-white rounded-xl shadow p-5 mt-6">
      <div className="flex flex-wrap gap-3 justify-between mb-5">
        <h2 className="text-xl font-bold">
          Enquiries ({filteredEnquiries.length})
        </h2>

        <input
          type="text"
          placeholder="Search Customer"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg p-2"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option>All</option>
          <option>New</option>
          <option>Design Pending</option>
          <option>Design Sent</option>
          <option>Customer Approval Pending</option>
          <option>Quotation Sent</option>
          <option>Payment Pending</option>
          <option>Follow-up Pending</option>
          <option>Converted</option>
          <option>Closed Lost</option>
        </select>

        <select
          value={sourceFilter}
          onChange={(e) => setSourceFilter(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option>All</option>
          <option>Instagram</option>
          <option>WhatsApp</option>
          <option>Reference</option>
          <option>Preschool Call</option>
          <option>Walk In</option>
          <option>Facebook</option>
        </select>

        <select
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option>All</option>
          <option>Customized Chocolates</option>
          <option>School Labels</option>
          <option>Logo Design</option>
          <option>Brand Stickers</option>
          <option>Gift Stickers</option>
          <option>Welcome Kit</option>
          <option>Event Kit</option>
          <option>Preschool Package</option>
          <option>Name Bracelet</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-purple-100">
              <th className="p-3">Customer</th>

              <th className="p-3">Product</th>

              <th className="p-3">Source</th>

              <th className="p-3">Quote</th>

              <th className="p-3">Follow Up</th>

              <th className="p-3">Status</th>

              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEnquiries.map((enquiry) => {
              const overdue =
                enquiry.followUpDate &&
                new Date(enquiry.followUpDate) < today &&
                enquiry.status !== "Converted";

              return (
                <tr
                  key={enquiry._id}
                  className={`border-b ${overdue ? "bg-red-50" : ""}`}
                >
                  <td className="p-3">
                    <div className="font-medium">{enquiry.customerName}</div>

                    <div className="text-sm text-gray-500">
                      {enquiry.phoneNumber}
                    </div>
                  </td>

                  <td className="p-3">{enquiry.product}</td>

                  <td className="p-3">{enquiry.source}</td>

                  <td className="p-3 font-semibold">₹{enquiry.quotedAmount}</td>

                  <td className="p-3">
                    {enquiry.followUpDate
                      ? new Date(enquiry.followUpDate).toLocaleDateString()
                      : "-"}

                    {overdue && (
                      <div className="text-red-600 text-xs font-semibold">
                        Overdue
                      </div>
                    )}
                  </td>

                  <td className="p-3">
                    <select
                      value={enquiry.status}
                      className="border rounded px-2 py-1"
                      onChange={(e) => updateStatus(enquiry, e.target.value)}
                    >
                      <option>New</option>

                      <option>Design Pending</option>

                      <option>Design Sent</option>

                      <option>Customer Approval Pending</option>

                      <option>Quotation Sent</option>

                      <option>Payment Pending</option>

                      <option>Follow-up Pending</option>

                      <option>Converted</option>

                      <option>Closed Lost</option>
                    </select>
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2 flex-wrap">
                      <Link
                        href={`/enquiries/edit/${enquiry._id}`}
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </Link>

                      {enquiry.status !== "Converted" && (
                        <button
                          onClick={() => convertToOrder(enquiry._id)}
                          className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                          Convert
                        </button>
                      )}

                      <button
                        onClick={() => deleteEnquiry(enquiry._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
