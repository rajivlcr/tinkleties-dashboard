"use client";

import { useEffect, useState } from "react";

export default function OrdersTable() {
  const [orders, setOrders] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  const [productFilter, setProductFilter] = useState("All");

  const [editingId, setEditingId] = useState("");

  const [editData, setEditData] = useState<any>({});

  async function loadOrders() {
    const res = await fetch("/api/orders");

    const data = await res.json();

    setOrders(data);
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function saveEdit() {
    const payload = {
      ...editData,

      balanceAmount:
        Number(editData.sellingPrice || 0) +
        Number(editData.shippingCharges || 0) -
        Number(editData.advancePaid || 0),
    };

    await fetch(`/api/orders/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setEditingId("");

    loadOrders();
  }

  async function deleteOrder(id: string) {
    if (!confirm("Delete this order?")) return;

    await fetch(`/api/orders/${id}`, {
      method: "DELETE",
    });

    loadOrders();
  }

  async function updateStatus(id: string, status: string) {
    await fetch(`/api/orders/status/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status,
      }),
    });

    loadOrders();
  }

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      o.phoneNumber?.includes(search);

    const matchesStatus = statusFilter === "All" || o.status === statusFilter;

    const matchesProduct =
      productFilter === "All" || o.productCategory === productFilter;

    return matchesSearch && matchesStatus && matchesProduct;
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
      <div className="flex flex-wrap gap-3 justify-between mb-5">
        <h2 className="text-2xl font-bold text-pink-600">
          Orders ({filteredOrders.length})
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
          <option>Pending</option>
          <option>In Progress</option>
          <option>Ready</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>

        <select
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="border rounded-lg p-2"
        >
          <option>All</option>
          <option>Customized Chocolates</option>
          <option>School Labels</option>
          <option>Gift Stickers</option>
          <option>Logo Design</option>
          <option>Brand Stickers</option>
          <option>Name Bracelet</option>
          <option>Watch Dial Bracelet</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-pink-50">
              <th className="p-3">Customer</th>

              <th className="p-3">Product</th>

              <th className="p-3">Qty</th>

              <th className="p-3">Order Value</th>

              <th className="p-3">Shipping</th>

              <th className="p-3">Total Value</th>

              <th className="p-3">Amount Paid</th>

              <th className="p-3">Balance Due</th>

              <th className="p-3">Status</th>

              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order._id} className="border-b">
                <td className="p-3">
                  {editingId === order._id ? (
                    <input
                      className="border p-1 rounded"
                      value={editData.customerName || ""}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          customerName: e.target.value,
                        })
                      }
                    />
                  ) : (
                    <>
                      <div className="font-medium">{order.customerName}</div>

                      <div className="text-sm text-gray-500">
                        {order.phoneNumber}
                      </div>
                    </>
                  )}
                </td>

                <td className="p-3">{order.productCategory}</td>

                <td className="p-3">{order.quantity}</td>

                <td className="p-3">
                  {editingId === order._id ? (
                    <input
                      type="number"
                      className="border p-1 rounded w-24"
                      value={editData.sellingPrice || 0}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          sellingPrice: Number(e.target.value),
                        })
                      }
                    />
                  ) : (
                    <span className="font-semibold">₹{order.sellingPrice}</span>
                  )}
                </td>

                <td className="p-3">
                  {editingId === order._id ? (
                    <input
                      type="number"
                      className="border p-1 rounded w-20"
                      value={editData.shippingCharges || 0}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          shippingCharges: Number(e.target.value),
                        })
                      }
                    />
                  ) : (
                    <>₹{order.shippingCharges || 0}</>
                  )}
                </td>

                <td className="p-3 font-semibold text-blue-600">
                  ₹{(order.sellingPrice || 0) + (order.shippingCharges || 0)}
                </td>

                <td className="p-3 text-green-600">
                  {editingId === order._id ? (
                    <input
                      type="number"
                      className="border p-1 rounded w-20"
                      value={editData.advancePaid || 0}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          advancePaid: Number(e.target.value),
                        })
                      }
                    />
                  ) : (
                    <>₹{order.advancePaid || 0}</>
                  )}
                </td>

                <td className="p-3 text-red-600 font-semibold">
                  ₹{order.balanceAmount || 0}
                </td>

                <td className="p-3">
                  <select
                    value={order.status}
                    className="border rounded px-2 py-1"
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Ready</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>

                <td className="p-3">
                  {editingId === order._id ? (
                    <button
                      onClick={saveEdit}
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(order._id);

                        setEditData(order);
                      }}
                      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => deleteOrder(order._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
