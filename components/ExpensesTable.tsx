"use client";

import { useEffect, useState } from "react";

export default function ExpensesTable() {
  const [expenses, setExpenses] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/expenses")
      .then((res) => res.json())
      .then(setExpenses);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow p-5 mt-6">
      <h2 className="text-xl font-bold mb-4">Expenses List</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-blue-100">
            <th className="p-2">Date</th>
            <th className="p-2">Expense</th>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr key={expense._id} className="border-t">
              <td className="p-2">
                {new Date(expense.date).toLocaleDateString()}
              </td>

              <td className="p-2">{expense.title}</td>

              <td className="p-2">{expense.category}</td>

              <td className="p-2">₹{expense.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
