"use client";

import { useState } from "react";

export default function ExpenseForm() {
  const [expense, setExpense] = useState({
    date: new Date().toISOString().split("T")[0],
    title: "",
    amount: 0,
    category: "",
  });

  async function saveExpense() {
    await fetch("/api/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expense),
    });

    alert("Expense Saved Successfully");

    window.location.reload();
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow max-w-3xl">
      <h2 className="text-2xl font-bold mb-5">Add New Expense</h2>

      <input
        type="date"
        value={expense.date}
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setExpense({
            ...expense,
            date: e.target.value,
          })
        }
      />

      <input
        className="border p-2 w-full mb-3 rounded"
        placeholder="Expense Name"
        onChange={(e) =>
          setExpense({
            ...expense,
            title: e.target.value,
          })
        }
      />

      <select
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) =>
          setExpense({
            ...expense,
            category: e.target.value,
          })
        }
      >
        <option>Select Category</option>
        <option>Instagram Ads</option>
        <option>Chocolate Purchase</option>
        <option>Sticker Printing</option>
        <option>Packaging</option>
        <option>Courier</option>
        <option>Raw Materials</option>
        <option>Miscellaneous</option>
      </select>

      <input
        type="number"
        className="border p-2 w-full mb-4 rounded"
        placeholder="Amount"
        onChange={(e) =>
          setExpense({
            ...expense,
            amount: Number(e.target.value),
          })
        }
      />

      <button
        onClick={saveExpense}
        className="bg-blue-500 text-white px-5 py-3 rounded-lg"
      >
        Save Expense
      </button>
    </div>
  );
}
