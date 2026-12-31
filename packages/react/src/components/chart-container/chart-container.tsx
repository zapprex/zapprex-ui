import * as React from "react";
import { cn } from "../../utils/cn";

export interface ChartContainerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional chart title. */
  title?: React.ReactNode;
  /** Optional chart subtitle or description. */
  description?: React.ReactNode;
}

/**
 * Consistent layout and card container for data visualization charts.
 */
export const ChartContainer = React.forwardRef<
  HTMLDivElement,
  ChartContainerProps
>(({ className, title, description, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-border bg-background p-6 text-foreground shadow-sm",
      className
    )}
    {...props}
  >
    {(title || description) && (
      <div className="mb-4 space-y-1">
        {title && <h3 className="text-base font-semibold">{title}</h3>}
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    )}
    <div className="w-full">{children}</div>
  </div>
));

ChartContainer.displayName = "ChartContainer";
