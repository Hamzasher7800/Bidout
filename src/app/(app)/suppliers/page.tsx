import { Tag } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

export default function SuppliersPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <EmptyState
        icon={Tag}
        title="OFS Suppliers"
        description="Browse the oilfield service supplier directory and invite them to your bids."
      />
    </div>
  );
}
