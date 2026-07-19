import { cn } from "@/lib/utils";

export type Column<T> = {
  key: string;
  header: React.ReactNode;
  render: (row: T) => React.ReactNode;
  className?: string;
  align?: "left" | "right" | "center";
};

/**
 * Generic striped data table with horizontal scroll on small screens.
 */
export function DataTable<T>({
  columns,
  rows,
  minWidth = 720,
  getKey,
}: {
  columns: Column<T>[];
  rows: T[];
  minWidth?: number;
  getKey?: (row: T, i: number) => string | number;
}) {
  const align = (a?: string) =>
    a === "right" ? "text-right" : a === "center" ? "text-center" : "text-left";

  return (
    <div className="scrollbar-thin overflow-x-auto">
      <table
        className="w-full border-collapse"
        style={{ minWidth }}
      >
        <thead>
          <tr className="border-b border-line">
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  "px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-4",
                  align(c.align),
                  c.className
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={getKey ? getKey(row, i) : i}
              className={cn(
                "transition-colors",
                i % 2 === 1 ? "bg-gray-1" : "bg-white",
                "hover:bg-primary-softer"
              )}
            >
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={cn(
                    "px-4 py-3.5 text-sm text-secondary",
                    align(c.align),
                    c.className
                  )}
                >
                  {c.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <div className="py-10 text-center text-sm text-gray-4">
          No records to display.
        </div>
      )}
    </div>
  );
}
