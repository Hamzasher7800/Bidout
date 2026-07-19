import { FileBarChart } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ReportingPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <EmptyState
        icon={FileBarChart}
        title="Reporting"
        description="Generate analytics and downloadable reports across bids, spend and suppliers."
      />
    </div>
  );
}
