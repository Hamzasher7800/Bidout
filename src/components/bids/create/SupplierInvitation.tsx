"use client";

import { useState } from "react";
import { Plus, Building2, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { Tag } from "@/components/ui/Tag";
import { suppliers as seed } from "@/lib/data";
import { cn } from "@/lib/utils";

export function SupplierInvitation() {
  const [list, setList] = useState(seed);

  const toggle = (id: number) =>
    setList((l) =>
      l.map((s) => (s.id === id ? { ...s, invited: !s.invited } : s))
    );

  return (
    <div className="max-w-3xl">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-4">
          Invite suppliers to submit a bid. {list.filter((s) => s.invited).length}{" "}
          selected.
        </p>
        <div className="flex gap-3">
          <SearchInput className="w-full sm:w-56" placeholder="Search suppliers..." />
          <Button size="sm" variant="soft" className="shrink-0">
            <Plus size={16} /> Invite New
          </Button>
        </div>
      </div>

      <div className="divide-y divide-line rounded-2xl border border-line">
        {list.map((s) => (
          <div key={s.id} className="flex items-center gap-4 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-2 text-gray-4">
              <Building2 size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-secondary">{s.name}</p>
              <button className="text-xs text-primary underline underline-offset-2">
                View Profile
              </button>
            </div>
            <Tag tone="gray">{s.category}</Tag>
            <button
              onClick={() => toggle(s.id)}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition-colors",
                s.invited
                  ? "bg-primary text-white hover:bg-primary-dark"
                  : "border border-line text-secondary hover:border-primary hover:text-primary"
              )}
            >
              {s.invited ? (
                <>
                  <Check size={15} /> Invited
                </>
              ) : (
                "Invite"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
