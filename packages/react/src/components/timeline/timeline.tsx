import * as React from "react";
import { cn } from "../../utils/cn";

export const Timeline = React.forwardRef<
  HTMLOListElement,
  React.OlHTMLAttributes<HTMLOListElement>
>(({ className, ...props }, ref) => (
  <ol
    ref={ref}
    className={cn("relative space-y-6 border-l border-border pl-6", className)}
    {...props}
  />
));
Timeline.displayName = "Timeline";

export interface TimelineItemProps
  extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  /** Event title. */
  title: React.ReactNode;
  /** Optional event description. */
  description?: React.ReactNode;
  /** Optional timestamp string or element. */
  timestamp?: React.ReactNode;
  /** Highlights this timeline marker. */
  active?: boolean;
}

export const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  ({ className, title, description, timestamp, active = false, ...props }, ref) => (
    <li ref={ref} className={cn("relative", className)} {...props}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-background",
          active ? "bg-primary" : "bg-muted-foreground/40"
        )}
      />
      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-foreground">{title}</h4>
          {timestamp && (
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          )}
        </div>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </li>
  )
);
TimelineItem.displayName = "TimelineItem";
