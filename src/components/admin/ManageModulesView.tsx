"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";
import { modules as seed } from "@/lib/data";

export function ManageModulesView() {
  const [items, setItems] = useState(seed);

  const toggle = (id: string) =>
    setItems((l) =>
      l.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m))
    );

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-1">
        <h1 className="text-lg font-semibold text-secondary">Manage Modules</h1>
        <p className="mt-1 text-sm text-gray-4">
          Enable or disable features for your organization.
        </p>
      </div>

      <div className="mt-4 divide-y divide-line">
        {items.map((m) => (
          <div key={m.id} className="flex items-center gap-4 py-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-secondary">{m.name}</p>
              <p className="text-sm text-gray-4">{m.description}</p>
            </div>
            <Toggle
              checked={m.enabled}
              onChange={() => toggle(m.id)}
              label={m.name}
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
