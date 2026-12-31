import * as React from "react";
import { cn } from "../../utils/cn";

export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Size of the textarea field. */
  size?: TextareaSize;
  /** Marks the textarea as invalid and applies error styling. */
  error?: boolean;
}

const sizeClasses: Record<TextareaSize, string> = {
  sm: "min-h-[72px] px-2.5 py-1.5 text-xs",
  md: "min-h-[96px] px-3 py-2 text-sm",
  lg: "min-h-[120px] px-4 py-2.5 text-base",
};

/**
 * Accessible, customizable multi-line textarea component with size variants and error state.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size = "md", error = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          "flex w-full rounded border bg-background text-foreground transition-colors",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-destructive focus-visible:ring-destructive"
            : "border-border focus-visible:ring-primary",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
