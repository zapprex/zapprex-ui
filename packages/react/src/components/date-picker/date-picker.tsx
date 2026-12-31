import * as React from "react";
import { cn } from "../../utils/cn";

export type DatePickerSize = "sm" | "md" | "lg";

export interface DatePickerProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "size" | "value" | "defaultValue" | "onChange"
  > {
  /** Controlled date string in YYYY-MM-DD format. */
  value?: string;
  /** Initial date string in YYYY-MM-DD format. */
  defaultValue?: string;
  /** Callback fired when the selected date changes. */
  onValueChange?: (value: string) => void;
  /** Native change handler. */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /** Size of the date picker input. */
  size?: DatePickerSize;
  /** Marks the date picker as invalid and applies error styling. */
  error?: boolean;
}

const sizeClasses: Record<DatePickerSize, string> = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-10 px-3 text-sm",
  lg: "h-11 px-4 text-base",
};

/**
 * Accessible date picker input component.
 */
export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      className,
      size = "md",
      error = false,
      onValueChange,
      onChange,
      ...props
    },
    ref
  ) => {
    return (
      <input
        ref={ref}
        type="date"
        aria-invalid={error || undefined}
        onChange={(e) => {
          onValueChange?.(e.target.value);
          onChange?.(e);
        }}
        className={cn(
          "flex w-full rounded border bg-background text-foreground transition-colors",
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

DatePicker.displayName = "DatePicker";
