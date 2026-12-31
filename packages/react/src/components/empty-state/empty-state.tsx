import * as React from "react";
import { cn } from "../../utils/cn";

export interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Primary heading for the empty state. */
  title: React.ReactNode;
  /** Supporting explanation text. */
  description?: React.ReactNode;
  /** Optional icon or illustration. */
  icon?: React.ReactNode;
  /** Optional call-to-action button or link. */
  action?: React.ReactNode;
}

/**
 * Empty content presentation component.
 */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, icon, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background p-8 text-center",
        className
      )}
      {...props}
    >
      {icon && <div className="mb-3 text-muted-foreground">{icon}</div>}
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
);

EmptyState.displayName = "EmptyState";
