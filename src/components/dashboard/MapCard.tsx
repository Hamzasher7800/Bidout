import { Truck, Plus, Minus } from "lucide-react";
import { Card } from "@/components/ui/Card";

/**
 * Stylised map card. Uses a soft CSS "map" background with a shipment pin —
 * avoids external tiles/keys while matching the Figma look.
 */
export function MapCard() {
  return (
    <Card className="relative overflow-hidden">
      <div className="relative h-[260px] w-full bg-[#eef1ec]">
        {/* faux streets */}
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "linear-gradient(#dfe4dc 1px, transparent 1px), linear-gradient(90deg, #dfe4dc 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(115deg, transparent 45%, #e6e9e2 45%, #e6e9e2 55%, transparent 55%), linear-gradient(200deg, transparent 60%, #e6e9e2 60%, #e6e9e2 66%, transparent 66%)",
          }}
        />
        {/* pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
          <div className="flex h-11 w-11 items-center justify-center rounded-full rounded-bl-none bg-primary text-white shadow-pop">
            <Truck size={20} />
          </div>
        </div>

        <span className="absolute left-4 top-4 text-xs font-medium text-gray-4">
          University of Houston
        </span>

        {/* zoom controls */}
        <div className="absolute bottom-4 right-4 flex overflow-hidden rounded-lg border border-line bg-white shadow-soft">
          <button className="flex h-9 w-9 items-center justify-center text-secondary hover:bg-gray-1">
            <Minus size={16} />
          </button>
          <span className="w-px bg-line" />
          <button className="flex h-9 w-9 items-center justify-center text-secondary hover:bg-gray-1">
            <Plus size={16} />
          </button>
        </div>
      </div>
    </Card>
  );
}
