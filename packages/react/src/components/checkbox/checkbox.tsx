import * as React from "react";
import { cn } from "../../utils/cn";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Optional label rendered beside the checkbox. */
  label?: React.ReactNode;
  /** Sets the native indeterminate state on the checkbox. */
  indeterminate?: boolean;
}

/**
 * Accessible checkbox input component.
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, indeterminate = false, id, ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement | null>(null);
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    React.useImperativeHandle(
      ref,
      () => innerRef.current as HTMLInputElement,
      []
    );

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const checkbox = (
      <input
        ref={innerRef}
        id={inputId}
        type="checkbox"
        className={cn(
          "h-4 w-4 shrink-0 rounded border border-border text-primary accent-primary",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    );

    if (!label) {
      return checkbox;
    }

    return (
      <label
        htmlFor={inputId}
        className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground"
      >
        {checkbox}
        <span>{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
