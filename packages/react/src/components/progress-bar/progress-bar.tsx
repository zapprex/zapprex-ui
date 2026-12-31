import * as React from "react";
import { cn } from "../../utils/cn";
import { Progress, type ProgressSize } from "../progress";

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Current value between 0 and max. */
  value?: number;
  /** Maximum value. */
  max?: number;
  /** Optional label displayed above the progress bar. */
  label?: React.ReactNode;
  /** Displays the calculated percentage next to the label. */
  showValue?: boolean;
  /** Height size of the progress bar. */
  size?: ProgressSize;
}

/**
 * Labeled data progress bar visualization.
 */
export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      className,
      value = 0,
      max = 100,
      label,
      showValue = false,
      size = "md",
      ...props
    },
    ref
  ) => {
    const safeMax = max > 0 ? max : 100;
    const clamped = Math.min(Math.max(value, 0), safeMax);
    const percentage = Math.round((clamped / safeMax) * 100);

    return (
      <div ref={ref} className={cn("w-full space-y-1.5", className)} {...props}>
        {(label || showValue) && (
          <div className="flex items-center justify-between text-xs font-medium text-foreground">
            <span>{label}</span>
            {showValue && (
              <span className="text-muted-foreground">{percentage}%</span>
            )}
          </div>
        )}
        <Progress value={clamped} max={safeMax} size={size} />
      </div>
    );
  }
);

ProgressBar.displayName = "ProgressBar";
