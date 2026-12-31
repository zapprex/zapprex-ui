import * as React from "react";
import { cn } from "../../utils/cn";

export type GridColumns = 1 | 2 | 3 | 4 | 6 | 12;
export type GridGap = "none" | "sm" | "md" | "lg";

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of columns in the grid. */
  columns?: GridColumns;
  /** Spacing between grid items. */
  gap?: GridGap;
}

const columnClasses: Record<GridColumns, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
  12: "grid-cols-4 sm:grid-cols-6 lg:grid-cols-12",
};

const gapClasses: Record<GridGap, string> = {
  none: "gap-0",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
};

/**
 * Responsive CSS Grid layout component.
 */
export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, columns = 1, gap = "md", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid",
          columnClasses[columns],
          gapClasses[gap],
          className
        )}
        {...props}
      />
    );
  }
);

Grid.displayName = "Grid";
