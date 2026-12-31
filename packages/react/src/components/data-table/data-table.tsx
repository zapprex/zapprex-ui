import * as React from "react";
import { cn } from "../../utils/cn";

export interface DataTableColumn<T> {
  /** Property key or unique column identifier. */
  key: keyof T | (string & {});
  /** Column header label. */
  header: React.ReactNode;
  /** Optional custom cell renderer. */
  render?: (row: T) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  /** Column definitions. */
  columns: DataTableColumn<T>[];
  /** Row data array. */
  data: T[];
  /** Message rendered when data is empty. */
  emptyText?: string;
  /** Custom row key extractor. */
  keyExtractor?: (row: T, index: number) => string | number;
  className?: string;
}

/**
 * Structured data table component.
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  emptyText = "No data available.",
  keyExtractor,
  className,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto rounded-lg border border-border",
        className
      )}
    >
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
          <tr>
            {columns.map((col) => (
              <th
                key={String(col.key)}
                scope="col"
                className={cn("px-4 py-3 font-medium", col.className)}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-background">
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-muted-foreground"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={keyExtractor ? keyExtractor(row, rowIndex) : rowIndex}
                className="transition-colors hover:bg-muted/40"
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className={cn("px-4 py-3 text-foreground", col.className)}
                  >
                    {col.render
                      ? col.render(row)
                      : String(row[col.key as keyof T] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
