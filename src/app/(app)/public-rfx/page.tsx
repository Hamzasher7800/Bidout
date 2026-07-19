import { Compass } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

export default function PublicRfxPage() {
  return (
    <div className="mx-auto max-w-[1240px]">
      <EmptyState
        icon={Compass}
        title="Browse Public RFx's"
        description="Discover public bidding opportunities posted by other organizations."
      />
    </div>
  );
}
