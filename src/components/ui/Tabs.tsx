"use client";

import { cn } from "@/lib/utils";

export type TabItem = {
  key: string;
  label: React.ReactNode;
  badge?: React.ReactNode;
};

export function Tabs({
  items,
  value,
  onChange,
  className,
}: {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "scrollbar-thin flex gap-1 overflow-x-auto border-b border-line",
        className
      )}
    >
      {items.map((t) => {
        const active = t.key === value;
        return (
          <button
            key={t.key}
            onClick={() => onChange(t.key)}
            className={cn(
              "relative flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors",
              active ? "text-primary" : "text-gray-4 hover:text-secondary"
            )}
          >
            {t.label}
            {t.badge}
            {active && (
              <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary" />
            )}
          </button>
        );
      })}
    </div>
  );
}
