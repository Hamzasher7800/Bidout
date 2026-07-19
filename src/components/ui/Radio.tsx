"use client";

import { cn } from "@/lib/utils";

export function Radio({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-secondary">
      <span
        onClick={onChange}
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors",
          checked ? "border-primary" : "border-gray-3"
        )}
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
      </span>
      {label}
    </label>
  );
}

export function RadioGroup({
  options,
  value,
  onChange,
  className,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-6", className)}>
      {options.map((o) => (
        <Radio
          key={o}
          label={o}
          checked={value === o}
          onChange={() => onChange(o)}
        />
      ))}
    </div>
  );
}
