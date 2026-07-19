import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export function SearchInput({
  className,
  placeholder = "Search here...",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={cn("relative", className)}>
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-3"
      />
      <input
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-line bg-white pl-10 pr-4 text-sm text-secondary placeholder:text-gray-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        {...props}
      />
    </div>
  );
}
