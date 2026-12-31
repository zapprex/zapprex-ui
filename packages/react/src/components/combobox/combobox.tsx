import * as React from "react";
import { cn } from "../../utils/cn";

export interface ComboboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  /** Available options to search and select from. */
  options: ComboboxOption[];
  /** Controlled selected option value. */
  value?: string;
  /** Initial selected option value for uncontrolled usage. */
  defaultValue?: string;
  /** Callback fired when an option is selected. */
  onValueChange?: (value: string) => void;
  /** Placeholder text for the search input. */
  placeholder?: string;
  /** Message shown when no options match the search query. */
  emptyText?: string;
  /** Disables the combobox. */
  disabled?: boolean;
  /** Accessible label for the combobox input. */
  "aria-label"?: string;
  className?: string;
}

/**
 * Searchable dropdown selection component.
 */
export const Combobox = React.forwardRef<HTMLInputElement, ComboboxProps>(
  (
    {
      options,
      value,
      defaultValue = "",
      onValueChange,
      placeholder = "Search...",
      emptyText = "No results found.",
      disabled = false,
      "aria-label": ariaLabel,
      className,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const selectedValue = value !== undefined ? value : internalValue;
    const selectedOption = options.find((o) => o.value === selectedValue);

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState(selectedOption?.label ?? "");
    const containerRef = React.useRef<HTMLDivElement>(null);
    const listboxId = React.useId();

    React.useEffect(() => {
      if (!open) {
        setQuery(selectedOption?.label ?? "");
      }
    }, [selectedOption, open]);

    React.useEffect(() => {
      const handleOutsideClick = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleOutsideClick);
      return () =>
        document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    const filteredOptions = React.useMemo(() => {
      const trimmed = query.trim().toLowerCase();
      if (!trimmed || trimmed === selectedOption?.label.toLowerCase()) {
        return options;
      }
      return options.filter((opt) =>
        opt.label.toLowerCase().includes(trimmed)
      );
    }, [options, query, selectedOption]);

    const selectOption = (opt: ComboboxOption) => {
      if (opt.disabled) return;
      if (value === undefined) {
        setInternalValue(opt.value);
      }
      setQuery(opt.label);
      setOpen(false);
      onValueChange?.(opt.value);
    };

    return (
      <div ref={containerRef} className={cn("relative w-full", className)}>
        <input
          ref={ref}
          type="text"
          role="combobox"
          aria-label={ariaLabel}
          aria-expanded={open}
          aria-controls={listboxId}
          aria-autocomplete="list"
          disabled={disabled}
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!open) setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className={cn(
            "flex h-10 w-full rounded border border-border bg-background px-3 text-sm text-foreground transition-colors",
            "placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
        />
        {open && !disabled && (
          <ul
            id={listboxId}
            role="listbox"
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded border border-border bg-background p-1 shadow-md"
          >
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                {emptyText}
              </li>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === selectedValue;
                return (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={opt.disabled || undefined}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      selectOption(opt);
                    }}
                    className={cn(
                      "cursor-pointer rounded-sm px-3 py-1.5 text-sm transition-colors",
                      opt.disabled
                        ? "cursor-not-allowed opacity-50"
                        : "hover:bg-muted",
                      isSelected && "bg-muted font-medium"
                    )}
                  >
                    {opt.label}
                  </li>
                );
              })
            )}
          </ul>
        )}
      </div>
    );
  }
);

Combobox.displayName = "Combobox";
