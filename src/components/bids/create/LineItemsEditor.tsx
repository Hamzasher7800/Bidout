"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { lineItems as seed, type LineItem } from "@/lib/data";

export function LineItemsEditor() {
  const [rows, setRows] = useState<LineItem[]>(seed);

  const addRow = () =>
    setRows((r) => [
      ...r,
      {
        id: Date.now(),
        description: "",
        unit: "Gallon",
        inputType: "USD",
        qty: 0,
        comment: "",
      },
    ]);

  return (
    <div>
      <div className="scrollbar-thin overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-line bg-gray-1 text-left text-xs font-semibold uppercase tracking-wide text-gray-4">
              <th className="px-4 py-3">Line Item Description</th>
              <th className="px-4 py-3">Unit/Measure</th>
              <th className="px-4 py-3">Input Type</th>
              <th className="px-4 py-3">QTY</th>
              <th className="px-4 py-3">Buyer Comment</th>
              <th className="w-12 px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className={i % 2 ? "bg-gray-1" : "bg-white"}>
                <td className="px-2 py-2">
                  <input
                    defaultValue={r.description}
                    placeholder="e.g. Diesel"
                    className="h-10 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-secondary hover:border-line focus:border-primary focus:bg-white focus:outline-none"
                  />
                </td>
                <td className="px-2 py-2">
                  <input
                    defaultValue={r.unit}
                    className="h-10 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-secondary hover:border-line focus:border-primary focus:bg-white focus:outline-none"
                  />
                </td>
                <td className="px-2 py-2">
                  <input
                    defaultValue={r.inputType}
                    className="h-10 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-secondary hover:border-line focus:border-primary focus:bg-white focus:outline-none"
                  />
                </td>
                <td className="px-2 py-2">
                  <input
                    type="number"
                    defaultValue={r.qty}
                    className="h-10 w-24 rounded-lg border border-transparent bg-transparent px-2 text-sm text-secondary hover:border-line focus:border-primary focus:bg-white focus:outline-none"
                  />
                </td>
                <td className="px-2 py-2">
                  <input
                    defaultValue={r.comment}
                    placeholder="Comment"
                    className="h-10 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-secondary hover:border-line focus:border-primary focus:bg-white focus:outline-none"
                  />
                </td>
                <td className="px-2 py-2 text-center">
                  <button
                    onClick={() => setRows((l) => l.filter((x) => x.id !== r.id))}
                    className="text-gray-3 hover:text-danger"
                    aria-label="Delete row"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4">
        <Button variant="soft" size="sm" onClick={addRow}>
          <Plus size={16} /> Add Line Item
        </Button>
      </div>
    </div>
  );
}
