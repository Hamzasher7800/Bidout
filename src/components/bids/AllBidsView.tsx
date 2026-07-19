"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { SearchInput } from "@/components/ui/SearchInput";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { allBids, draftBids, closedBids, type Bid } from "@/lib/data";

const columns: Column<Bid>[] = [
  { key: "id", header: "Bid ID", render: (r) => r.id, className: "w-24" },
  { key: "title", header: "Title", render: (r) => r.title },
  { key: "creator", header: "Creator", render: (r) => r.creator },
  { key: "entries", header: "Entries", render: (r) => r.entries },
  { key: "endTime", header: "End Time", render: (r) => r.endTime },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: (r) => (
      <Link
        href={`/bids/${r.id}`}
        className="font-medium text-primary underline underline-offset-2 hover:text-primary-dark"
      >
        {r.status === "draft" ? "Edit Draft" : "View Details"}
      </Link>
    ),
  },
];

export function AllBidsView() {
  const [tab, setTab] = useState<"open" | "closed">("open");
  const [query, setQuery] = useState("");

  const filter = (rows: Bid[]) =>
    rows.filter(
      (r) =>
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.id.includes(query) ||
        r.creator.toLowerCase().includes(query.toLowerCase())
    );

  const openRows = useMemo(() => filter(allBids), [query]);
  const drafts = useMemo(() => filter(draftBids), [query]);
  const closedRows = useMemo(() => filter(closedBids), [query]);

  return (
    <Card className="p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-lg font-semibold text-secondary">
          {tab === "open" ? "All Bids" : "Closed Bids"}{" "}
          <span className="text-gray-3">
            ({tab === "open" ? allBids.length : closedBids.length})
          </span>
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex rounded-full bg-gray-2 p-1">
            <button
              onClick={() => setTab("open")}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                tab === "open"
                  ? "bg-primary-soft text-primary"
                  : "text-gray-4 hover:text-secondary"
              )}
            >
              Open Bids ({allBids.length})
            </button>
            <button
              onClick={() => setTab("closed")}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                tab === "closed"
                  ? "bg-primary-soft text-primary"
                  : "text-gray-4 hover:text-secondary"
              )}
            >
              Close Bids ({closedBids.length})
            </button>
          </div>
          <SearchInput
            className="w-full sm:w-56"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {tab === "open" ? (
        <>
          <div className="mt-4">
            <DataTable columns={columns} rows={openRows} getKey={(_, i) => `o${i}`} />
          </div>

          <div className="mt-6">
            <h2 className="px-1 text-lg font-semibold text-secondary">
              Draft Bids <span className="text-gray-3">({draftBids.length})</span>
            </h2>
            <div className="mt-2">
              <DataTable columns={columns} rows={drafts} getKey={(_, i) => `d${i}`} />
            </div>
          </div>
        </>
      ) : (
        <div className="mt-4">
          <DataTable columns={columns} rows={closedRows} getKey={(_, i) => `c${i}`} />
        </div>
      )}
    </Card>
  );
}
