import { BidDetailView } from "@/components/bids/BidDetailView";

export default function BidDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="mx-auto max-w-[1240px]">
      <BidDetailView bidId={params.id} />
    </div>
  );
}
