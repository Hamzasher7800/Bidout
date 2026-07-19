import { ClipboardList } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

export default function InvoicesPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <EmptyState
        icon={ClipboardList}
        title="Manage Invoices"
        description="Review, approve and track invoices tied to your awarded bids."
      />
    </div>
  );
}
