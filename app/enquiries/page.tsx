import EnquiryForm from "@/components/EnquiryForm";
import EnquiriesTable from "@/components/EnquiriesTable";

export default function EnquiriesPage() {
  return (
    <main className="p-6">
      <EnquiryForm />

      <EnquiriesTable />
    </main>
  );
}
