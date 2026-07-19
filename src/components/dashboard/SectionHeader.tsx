import Link from "next/link";

export function SectionHeader({
  title,
  href,
  actionLabel = "View all",
}: {
  title: string;
  href?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-lg font-semibold text-primary">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-sm font-medium text-secondary underline underline-offset-2 hover:text-primary"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
