import * as React from "react";
import { cn } from "../../utils/cn";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Size of the select control. */
  size?: SelectSize;
  /** Marks the select as invalid and applies error styling. */
  error?: boolean;
  /** Optional array of options to render instead of manual <option> children. */
  options?: SelectOption[];
  /** Optional placeholder option rendered as disabled first item. */
  placeholder?: string;
}

const sizeClasses: Record<SelectSize, string> = {
  sm: "h-8 px-2.5 text-xs",
  md: "h-10 px-3 text-sm",
  lg: "h-11 px-4 text-base",
};

/**
 * Accessible dropdown select component.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      size = "md",
      error = false,
      options,
      placeholder,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <select
        ref={ref}
        aria-invalid={error || undefined}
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
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))
          : children}
      </select>
    );
  }
);

Select.displayName = "Select";
