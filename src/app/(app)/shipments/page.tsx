import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { BidTable } from "@/components/dashboard/BidTable";
import { activeShipments } from "@/lib/data";

export default function ShipmentsPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <Card className="p-5 sm:p-6">
        <SectionHeader title="Active Shipments" />
        <div className="mt-3">
          <BidTable rows={activeShipments} actionLabel="Track" />
        </div>
      </Card>
    </div>
  );
}
