import * as React from "react";
import { cn } from "../../utils/cn";

export type RadioGroupOrientation = "vertical" | "horizontal";

interface RadioGroupContextValue {
  name: string;
  value?: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

const RadioGroupContext = React.createContext<
  RadioGroupContextValue | undefined
>(undefined);

function useRadioGroupContext(): RadioGroupContextValue {
  const ctx = React.useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error("RadioGroupItem must be used within <RadioGroup>");
  }
  return ctx;
}

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback fired when selection changes. */
  onValueChange?: (value: string) => void;
  /** Form field name shared by all items. */
  name?: string;
  /** Layout orientation of the radio items. */
  orientation?: RadioGroupOrientation;
  /** Disables all items in the group. */
  disabled?: boolean;
}

/**
 * Accessible single-choice radio group container.
 */
export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      name,
      orientation = "vertical",
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const activeValue = value !== undefined ? value : internalValue;
    const generatedName = React.useId();
    const groupName = name ?? generatedName;

    const handleValueChange = React.useCallback(
      (next: string) => {
        if (value === undefined) {
          setInternalValue(next);
        }
        onValueChange?.(next);
      },
      [value, onValueChange]
    );

    const contextValue = React.useMemo(
      () => ({
        name: groupName,
        value: activeValue,
        onValueChange: handleValueChange,
        disabled,
      }),
      [groupName, activeValue, handleValueChange, disabled]
    );

    return (
      <RadioGroupContext.Provider value={contextValue}>
        <div
          ref={ref}
          role="radiogroup"
          aria-orientation={orientation}
          className={cn(
            "flex",
            orientation === "vertical" ? "flex-col gap-2" : "flex-row gap-4",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

export interface RadioGroupItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value"> {
  /** Value for this radio option. */
  value: string;
  /** Optional label rendered beside the radio button. */
  label?: React.ReactNode;
}

export const RadioGroupItem = React.forwardRef<
  HTMLInputElement,
  RadioGroupItemProps
>(({ className, value, label, disabled, id, ...props }, ref) => {
  const {
    name,
    value: groupValue,
    onValueChange,
    disabled: groupDisabled,
  } = useRadioGroupContext();
  const generatedId = React.useId();
  const itemId = id ?? generatedId;
  const isDisabled = Boolean(disabled || groupDisabled);
  const isChecked = groupValue === value;

  const radio = (
    <input
      ref={ref}
      id={itemId}
      type="radio"
      name={name}
      value={value}
      checked={isChecked}
      disabled={isDisabled}
      onChange={() => onValueChange(value)}
      className={cn(
        "h-4 w-4 shrink-0 border-border text-primary accent-primary",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );

  if (!label) {
    return radio;
  }

  return (
    <label
      htmlFor={itemId}
      className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground"
    >
      {radio}
      <span>{label}</span>
    </label>
  );
});
RadioGroupItem.displayName = "RadioGroupItem";
