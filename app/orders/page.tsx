import OrderForm from "@/components/OrderForm";
import OrdersTable from "@/components/OrdersTable";

export default function OrdersPage() {
  return (
    <main className="p-6">
      <OrderForm />

      <OrdersTable />
    </main>
  );
}
