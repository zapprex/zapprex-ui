import * as React from "react";
import { cn } from "../../utils/cn";

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Desired width-to-height ratio (e.g., 16 / 9, 4 / 3, 1). */
  ratio?: number;
}

/**
 * Maintains a consistent width-to-height aspect ratio for media and containers.
 */
export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ className, ratio = 1, style, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        style={{
          ...style,
          paddingBottom: `${100 / ratio}%`,
        }}
        className={cn("relative w-full overflow-hidden", className)}
        {...props}
      >
        <div className="absolute inset-0">{children}</div>
      </div>
    );
  }
);

AspectRatio.displayName = "AspectRatio";
