import { cn } from "@/lib/utils";

/**
 * BID | OUT wordmark — "BID" in brand green, a thin divider, "OUT" in navy.
 * Recreated as text so it stays crisp at any size and adapts to context.
 */
export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
  };
  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2 font-bold tracking-tight",
        sizes[size],
        className
      )}
    >
      <span className="text-primary">BID</span>
      <span className="h-[1em] w-px translate-y-[1px] bg-secondary/70" />
      <span className="text-secondary">OUT</span>
    </span>
  );
}
