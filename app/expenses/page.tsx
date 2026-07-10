import ExpenseForm from "@/components/ExpenseForm";
import ExpensesTable from "@/components/ExpensesTable";

export default function ExpensesPage() {
  return (
    <main className="p-6">
      <ExpenseForm />

      <ExpensesTable />
    </main>
  );
}
