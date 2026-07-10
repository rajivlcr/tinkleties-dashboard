"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditEnquiryPage() {
  const { id } = useParams();

  const router = useRouter();

  const [form, setForm] = useState<any>(null);

  useEffect(() => {
    async function loadEnquiry() {
      const res = await fetch(`/api/enquiries/${id}`);

      const data = await res.json();

      setForm({
        ...data,

        date: data.date ? data.date.split("T")[0] : "",

        followUpDate: data.followUpDate ? data.followUpDate.split("T")[0] : "",
      });
    }

    if (id) loadEnquiry();
  }, [id]);

  async function saveChanges() {
    await fetch(`/api/enquiries/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(form),
    });

    alert("Enquiry Updated Successfully");

    router.push("/enquiries");
  }

  if (!form) return null;

  return (
    <main className="p-6">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-3xl">
        <h1 className="text-2xl font-bold text-purple-600 mb-6">
          Edit Enquiry
        </h1>

        <input
          type="date"
          value={form.date}
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              date: e.target.value,
            })
          }
        />

        <input
          value={form.customerName}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Customer Name"
          onChange={(e) =>
            setForm({
              ...form,
              customerName: e.target.value,
            })
          }
        />

        <input
          value={form.phoneNumber}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Phone Number"
          onChange={(e) =>
            setForm({
              ...form,
              phoneNumber: e.target.value,
            })
          }
        />

        <select
          value={form.source}
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              source: e.target.value,
            })
          }
        >
          <option>Instagram</option>

          <option>WhatsApp</option>

          <option>Reference</option>

          <option>Preschool Call</option>

          <option>Walk In</option>
        </select>

        <input
          value={form.product}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Product"
          onChange={(e) =>
            setForm({
              ...form,
              product: e.target.value,
            })
          }
        />

        <textarea
          value={form.requirement}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Requirement"
          onChange={(e) =>
            setForm({
              ...form,
              requirement: e.target.value,
            })
          }
        />

        <input
          type="number"
          value={form.quotedAmount}
          className="border p-2 w-full mb-3 rounded"
          placeholder="Quoted Amount"
          onChange={(e) =>
            setForm({
              ...form,
              quotedAmount: Number(e.target.value),
            })
          }
        />

        <input
          type="date"
          value={form.followUpDate}
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              followUpDate: e.target.value,
            })
          }
        />

        <select
          value={form.status}
          className="border p-2 w-full mb-4 rounded"
          onChange={(e) =>
            setForm({
              ...form,
              status: e.target.value,
            })
          }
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

        <button
          onClick={saveChanges}
          className="bg-purple-600 text-white px-5 py-3 rounded-xl w-full"
        >
          Save Changes
        </button>
      </div>
    </main>
  );
}
