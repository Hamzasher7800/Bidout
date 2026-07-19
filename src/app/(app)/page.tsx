import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { BidTable } from "@/components/dashboard/BidTable";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { MapCard } from "@/components/dashboard/MapCard";
import { LinkedInCard } from "@/components/dashboard/LinkedInCard";
import { activeBids, activeShipments } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_400px]">
        {/* Left / center column */}
        <div className="flex flex-col gap-5">
          <Card className="p-5 sm:p-6">
            <SectionHeader title="Active Bids" href="/bids" />
            <div className="mt-3">
              <BidTable rows={activeBids} />
            </div>

            <div className="mt-6">
              <SectionHeader title="Active Shipments" href="/shipments" />
              <div className="mt-3">
                <BidTable rows={activeShipments} />
              </div>
            </div>
          </Card>

          <MapCard />
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-5">
          <div className="h-[560px] xl:h-[640px]">
            <ActivityFeed />
          </div>
          <LinkedInCard />
        </div>
      </div>
    </div>
  );
}
