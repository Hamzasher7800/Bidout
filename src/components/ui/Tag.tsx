import { cn } from "@/lib/utils";

type Tone = "green" | "gray" | "navy" | "red" | "amber";

const tones: Record<Tone, string> = {
  green: "bg-primary-soft text-primary",
  gray: "bg-gray-2 text-gray-4",
  navy: "bg-secondary/10 text-secondary",
  red: "bg-danger/10 text-danger",
  amber: "bg-amber-100 text-amber-700",
};

export function Tag({
  children,
  tone = "green",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
