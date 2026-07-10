export default function StatsBanner() {
  return (
    <div className="grid md:grid-cols-4 gap-4 mb-6">
      <div className="bg-green-100 p-5 rounded-2xl">💰 Revenue</div>

      <div className="bg-yellow-100 p-5 rounded-2xl">📦 Orders</div>

      <div className="bg-blue-100 p-5 rounded-2xl">📈 Profit</div>

      <div className="bg-red-100 p-5 rounded-2xl">💸 Expenses</div>
    </div>
  );
}
