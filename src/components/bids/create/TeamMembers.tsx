"use client";

import { UserPlus, X } from "lucide-react";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { teamMembers as seed } from "@/lib/data";

export function TeamMembers() {
  const [members, setMembers] = useState(seed);

  return (
    <div className="max-w-3xl">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-gray-4">
          Team members can view and manage this bid.
        </p>
        <Button size="sm" variant="soft">
          <UserPlus size={16} /> Add Member
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 rounded-2xl border border-line p-3"
          >
            <Avatar name={m.name} size={40} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-secondary">
                {m.name}
              </p>
              <p className="truncate text-xs text-gray-4">{m.email}</p>
            </div>
            <button
              onClick={() => setMembers((l) => l.filter((x) => x.id !== m.id))}
              className="text-gray-3 hover:text-danger"
              aria-label={`Remove ${m.name}`}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
