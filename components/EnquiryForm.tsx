"use client";

import { useState } from "react";

export default function EnquiryForm() {
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],

    customerName: "",

    phoneNumber: "",

    source: "Instagram",

    product: "",

    requirement: "",

    quotedAmount: 0,

    followUpDate: "",

    status: "New",

    notes: "",
  });

  async function saveEnquiry() {
    await fetch("/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Enquiry Saved Successfully");

    window.location.reload();
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-600 mb-6">
        Add New Enquiry
      </h2>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Enquiry Date</label>

        <input
          type="date"
          value={form.date}
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              date: e.target.value,
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Customer Name</label>

        <input
          placeholder="Customer Name"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              customerName: e.target.value,
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Phone Number</label>

        <input
          placeholder="Phone Number"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              phoneNumber: e.target.value,
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Lead Source</label>

        <select
          className="border p-2 w-full rounded"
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
          <option>Facebook</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Product Interested</label>

        <select
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              product: e.target.value,
            })
          }
        >
          <option>Select Product</option>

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

      <div className="mb-3">
        <label className="block mb-1 font-medium">Requirement</label>

        <textarea
          rows={3}
          placeholder="Customer Requirement"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              requirement: e.target.value,
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Quoted Amount</label>

        <input
          type="number"
          placeholder="Quoted Amount"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              quotedAmount: Number(e.target.value),
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Follow-up Date</label>

        <input
          type="date"
          value={form.followUpDate}
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              followUpDate: e.target.value,
            })
          }
        />
      </div>

      <div className="mb-3">
        <label className="block mb-1 font-medium">Status</label>

        <select
          className="border p-2 w-full rounded"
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
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Notes</label>

        <textarea
          rows={3}
          placeholder="Additional Notes"
          className="border p-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              notes: e.target.value,
            })
          }
        />
      </div>

      <button
        onClick={saveEnquiry}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-3 rounded-xl w-full"
      >
        Save Enquiry
      </button>
    </div>
  );
}
