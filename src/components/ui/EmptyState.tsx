import { type LucideIcon } from "lucide-react";
import { Card } from "./Card";

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <Card className="flex min-h-[420px] flex-col items-center justify-center gap-4 p-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon size={28} />
      </span>
      <div>
        <h1 className="text-lg font-semibold text-secondary">{title}</h1>
        <p className="mx-auto mt-1 max-w-sm text-sm text-gray-4">{description}</p>
      </div>
    </Card>
  );
}
