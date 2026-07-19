import { Mail, Check } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { activities } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ActivityFeed() {
  return (
    <Card className="flex h-full flex-col">
      <div className="px-5 pb-3 pt-5">
        <h2 className="text-lg font-semibold text-primary">Activity</h2>
      </div>
      <div className="scrollbar-thin flex-1 overflow-y-auto px-2">
        {activities.map((a) => (
          <div
            key={a.id}
            className="flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-gray-1"
          >
            <span className="relative mt-0.5">
              {a.unread && (
                <span className="absolute -left-2 top-2 h-2 w-2 rounded-full bg-primary" />
              )}
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full",
                  a.kind === "message"
                    ? "bg-primary-soft text-primary"
                    : "bg-gray-2 text-gray-4"
                )}
              >
                {a.kind === "message" ? <Mail size={15} /> : <Check size={15} />}
              </span>
            </span>
            <p className="flex-1 pt-1 text-sm leading-snug text-secondary">
              <span className="font-semibold">{a.actor}</span> {a.text}
            </p>
            <span className="whitespace-nowrap pt-1 text-xs text-gray-3">
              {a.time}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-line py-3 text-center">
        <button className="text-sm font-medium text-secondary underline underline-offset-2 hover:text-primary">
          View all
        </button>
      </div>
    </Card>
  );
}
