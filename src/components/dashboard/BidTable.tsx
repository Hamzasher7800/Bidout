import Link from "next/link";
import type { Bid } from "@/lib/data";

/**
 * Compact striped table used on the dashboard for Active Bids / Shipments.
 * Scrolls horizontally on narrow screens so it never breaks the layout.
 */
export function BidTable({
  rows,
  actionLabel = "View Details",
}: {
  rows: Bid[];
  actionLabel?: string;
}) {
  return (
    <div className="scrollbar-thin -mx-2 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse">
        <thead>
          <tr className="text-left text-xs font-medium text-gray-4">
            <th className="px-3 py-2 font-medium">Bid ID</th>
            <th className="px-3 py-2 font-medium">Title</th>
            <th className="px-3 py-2 font-medium">Entries</th>
            <th className="px-3 py-2 font-medium">End Time</th>
            <th className="px-3 py-2 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className={i % 2 === 1 ? "bg-gray-1" : "bg-white"}
            >
              <td className="rounded-l-lg px-3 py-3 text-sm text-secondary">
                {r.id}
              </td>
              <td className="px-3 py-3 text-sm text-secondary">{r.title}</td>
              <td className="px-3 py-3 text-sm text-secondary">{r.entries}</td>
              <td className="px-3 py-3 text-sm text-secondary">{r.endTime}</td>
              <td className="rounded-r-lg px-3 py-3 text-right">
                <Link
                  href={`/bids/${r.id}`}
                  className="text-sm font-medium text-secondary underline underline-offset-2 hover:text-primary"
                >
                  {actionLabel}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
