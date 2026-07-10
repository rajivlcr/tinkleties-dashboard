import Link from "next/link";
import DashboardCard from "@/components/DashboardCards";
import DashboardSummary from "@/components/DashboardSummary";

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50 p-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-8">
        🎀 TinkleTies Dashboard
      </h1>
      <DashboardSummary />
      {/* Navigation Buttons */}
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/enquiries"
          className="bg-purple-500 text-white px-6 py-3 rounded-lg shadow hover:bg-purple-600"
        >
          👥 Enquiries
        </Link>
        <Link
          href="/orders"
          className="bg-pink-500 text-white px-6 py-3 rounded-lg shadow hover:bg-pink-600"
        >
          ➕ Add Orders
        </Link>

        <Link
          href="/expenses"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-600"
        >
          💰 Add Expenses
        </Link>
      </div>
      {/* Welcome Section */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-3">Welcome to TinkleTies</h2>

        <p className="text-gray-600">
          Track orders, expenses, profits and customer data for your business.
        </p>

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Products & Services</h3>

          <ul className="list-disc ml-5 text-gray-600">
            <li>Customized Chocolates</li>
            <li>Name Bracelets</li>
            <li>School Labels</li>
            <li>Gift Stickers</li>
            <li>Fridge Magnets</li>
            <li>Keychains</li>
            <li>Logo Design</li>
            <li>Brand Stickers</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
