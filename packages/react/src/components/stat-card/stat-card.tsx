import * as React from "react";
import { cn } from "../../utils/cn";

export interface StatCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Metric label or title. */
  title: React.ReactNode;
  /** Primary metric value. */
  value: React.ReactNode;
  /** Optional supporting description. */
  description?: React.ReactNode;
  /** Optional trend badge. */
  trend?: {
    value: string;
    positive?: boolean;
  };
  /** Optional icon rendered in the header. */
  icon?: React.ReactNode;
}

/**
 * KPI and analytics metric card component.
 */
export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, title, value, description, trend, icon, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border border-border bg-background p-6 text-foreground shadow-sm",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          {icon && <span className="text-muted-foreground">{icon}</span>}
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold tracking-tight">{value}</span>
          {trend && (
            <span
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-emerald-600" : "text-destructive"
              )}
            >
              {trend.value}
            </span>
          )}
        </div>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    );
  }
);

StatCard.displayName = "StatCard";
