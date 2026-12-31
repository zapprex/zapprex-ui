import * as React from "react";
import { cn } from "../../utils/cn";

export type AccordionType = "single" | "multiple";

interface AccordionContextValue {
  openValues: string[];
  toggleItem: (value: string) => void;
  baseId: string;
}

const AccordionContext = React.createContext<AccordionContextValue | undefined>(
  undefined
);

function useAccordionContext(): AccordionContextValue {
  const ctx = React.useContext(AccordionContext);
  if (!ctx) {
    throw new Error("Accordion components must be used within <Accordion>");
  }
  return ctx;
}

interface AccordionItemContextValue {
  value: string;
  isOpen: boolean;
}

const AccordionItemContext = React.createContext<
  AccordionItemContextValue | undefined
>(undefined);

function useAccordionItemContext(): AccordionItemContextValue {
  const ctx = React.useContext(AccordionItemContext);
  if (!ctx) {
    throw new Error(
      "AccordionTrigger and AccordionContent must be used within <AccordionItem>"
    );
  }
  return ctx;
}

function normalizeValues(val?: string | string[]): string[] {
  if (val === undefined) return [];
  return Array.isArray(val) ? val : [val];
}

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Whether one or multiple items can be open simultaneously. */
  type?: AccordionType;
  /** Controlled open item value(s). */
  value?: string | string[];
  /** Initial open item value(s) for uncontrolled usage. */
  defaultValue?: string | string[];
  /** Callback fired when open items change. */
  onValueChange?: (value: string | string[]) => void;
  /** When type="single", allows closing the currently open item. */
  collapsible?: boolean;
}

/**
 * Expandable accordion container supporting single and multiple open sections.
 */
export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      className,
      type = "single",
      value,
      defaultValue,
      onValueChange,
      collapsible = true,
      children,
      ...props
    },
    ref
  ) => {
    const [internalValues, setInternalValues] = React.useState<string[]>(() =>
      normalizeValues(defaultValue)
    );
    const openValues =
      value !== undefined ? normalizeValues(value) : internalValues;
    const baseId = React.useId();

    const toggleItem = React.useCallback(
      (itemValue: string) => {
        const isCurrentlyOpen = openValues.includes(itemValue);
        let next: string[];

        if (type === "single") {
          if (isCurrentlyOpen) {
            next = collapsible ? [] : openValues;
          } else {
            next = [itemValue];
          }
        } else {
          next = isCurrentlyOpen
            ? openValues.filter((v) => v !== itemValue)
            : [...openValues, itemValue];
        }

        if (value === undefined) {
          setInternalValues(next);
        }
        onValueChange?.(type === "single" ? (next[0] ?? "") : next);
      },
      [openValues, type, collapsible, value, onValueChange]
    );

    const contextValue = React.useMemo(
      () => ({ openValues, toggleItem, baseId }),
      [openValues, toggleItem, baseId]
    );

    return (
      <AccordionContext.Provider value={contextValue}>
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

export interface AccordionItemProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Unique value for this accordion item. */
  value: string;
}

export const AccordionItem = React.forwardRef<
  HTMLDivElement,
  AccordionItemProps
>(({ className, value, children, ...props }, ref) => {
  const { openValues } = useAccordionContext();
  const isOpen = openValues.includes(value);

  const itemContext = React.useMemo(
    () => ({ value, isOpen }),
    [value, isOpen]
  );

  return (
    <AccordionItemContext.Provider value={itemContext}>
      <div
        ref={ref}
        data-state={isOpen ? "open" : "closed"}
        className={cn("border-b border-border", className)}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(({ className, children, onClick, ...props }, ref) => {
  const { toggleItem, baseId } = useAccordionContext();
  const { value, isOpen } = useAccordionItemContext();

  return (
    <button
      ref={ref}
      type="button"
      id={`${baseId}-trigger-${value}`}
      aria-expanded={isOpen}
      aria-controls={`${baseId}-content-${value}`}
      onClick={(e) => {
        toggleItem(value);
        onClick?.(e);
      }}
      className={cn(
        "flex w-full items-center justify-between py-4 text-left text-sm font-medium transition-all",
        "hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <svg
        aria-hidden="true"
        className={cn(
          "h-4 w-4 shrink-0 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

export interface AccordionContentProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const AccordionContent = React.forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(({ className, children, ...props }, ref) => {
  const { baseId } = useAccordionContext();
  const { value, isOpen } = useAccordionItemContext();

  return (
    <div
      ref={ref}
      role="region"
      id={`${baseId}-content-${value}`}
      aria-labelledby={`${baseId}-trigger-${value}`}
      hidden={!isOpen}
      className={cn("pb-4 pt-0 text-sm text-muted-foreground", className)}
      {...props}
    >
      {isOpen ? children : null}
    </div>
  );
});
AccordionContent.displayName = "AccordionContent";
