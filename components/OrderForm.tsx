"use client";

import { useState } from "react";

export default function OrderForm() {
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],

    customerName: "",
    phoneNumber: "",
    productCategory: "",

    quantity: 1,

    sellingPrice: 0,

    shippingCharges: 0,

    advancePaid: 0,

    balanceAmount: 0,

    status: "Pending",
  });

  async function saveOrder() {
    const payload = {
      ...form,

      balanceAmount:
        Number(form.sellingPrice || 0) +
        Number(form.shippingCharges || 0) -
        Number(form.advancePaid || 0),
    };

    await fetch("/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    alert("Order Saved Successfully");

    window.location.reload();
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-5">Add New Order</h2>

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
        placeholder="Customer Name"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            customerName: e.target.value,
          })
        }
      />

      <input
        placeholder="Phone Number"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            phoneNumber: e.target.value,
          })
        }
      />

      <select
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            productCategory: e.target.value,
          })
        }
      >
        <option>Select Product</option>

        <option>Customized Chocolates</option>

        <option>Name Bracelet</option>

        <option>Watch Dial Bracelet</option>

        <option>School Labels</option>

        <option>Gift Stickers</option>

        <option>Logo Design</option>

        <option>Brand Stickers</option>
      </select>

      <input
        type="number"
        placeholder="Quantity"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            quantity: Number(e.target.value),
          })
        }
      />

      <input
        type="number"
        placeholder="Order Value"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            sellingPrice: Number(e.target.value),
          })
        }
      />

      <input
        type="number"
        placeholder="Shipping Charges"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            shippingCharges: Number(e.target.value),
          })
        }
      />

      <input
        type="number"
        placeholder="Amount Paid"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            advancePaid: Number(e.target.value),
          })
        }
      />

      <div className="bg-pink-50 rounded-xl p-4 mb-4">
        <div className="flex justify-between mb-2">
          <span>Total Value</span>

          <span className="font-semibold">
            ₹{(form.sellingPrice || 0) + (form.shippingCharges || 0)}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Balance Due</span>

          <span className="font-bold text-red-600">
            ₹
            {(form.sellingPrice || 0) +
              (form.shippingCharges || 0) -
              (form.advancePaid || 0)}
          </span>
        </div>
      </div>

      <select
        className="border p-2 w-full mb-4 rounded"
        onChange={(e) =>
          setForm({
            ...form,
            status: e.target.value,
          })
        }
      >
        <option>Pending</option>

        <option>In Progress</option>

        <option>Ready</option>

        <option>Delivered</option>

        <option>Cancelled</option>
      </select>

      <button
        onClick={saveOrder}
        className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-xl w-full"
      >
        Save Order
      </button>
    </div>
  );
}
