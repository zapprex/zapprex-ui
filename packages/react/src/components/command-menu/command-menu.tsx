import * as React from "react";
import { cn } from "../../utils/cn";

export interface CommandMenuItem {
  label: string;
  value: string;
  shortcut?: string;
  onSelect?: () => void;
}

export interface CommandMenuProps {
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state for uncontrolled usage. */
  defaultOpen?: boolean;
  /** Callback fired when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Commands displayed in the palette. */
  items: CommandMenuItem[];
  /** Search input placeholder. */
  placeholder?: string;
  /** Message displayed when no commands match. */
  emptyText?: string;
  className?: string;
}

/**
 * Keyboard-driven command palette dialog.
 */
export function CommandMenu({
  open,
  defaultOpen = false,
  onOpenChange,
  items,
  placeholder = "Type a command or search...",
  emptyText = "No commands found.",
  className,
}: CommandMenuProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const [query, setQuery] = React.useState("");
  const isOpen = open !== undefined ? open : internalOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setInternalOpen(next);
      }
      if (!next) {
        setQuery("");
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange]
  );

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setOpen]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-24"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className={cn(
          "w-full max-w-lg overflow-hidden rounded-lg border border-border bg-background text-foreground shadow-xl",
          className
        )}
      >
        <div className="border-b border-border p-3">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
        <ul role="listbox" className="max-h-72 overflow-y-auto p-1">
          {filtered.length === 0 ? (
            <li className="px-3 py-4 text-center text-sm text-muted-foreground">
              {emptyText}
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.value} role="option" aria-selected={false}>
                <button
                  type="button"
                  onClick={() => {
                    item.onSelect?.();
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                >
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <kbd className="rounded border border-border px-1.5 py-0.5 text-xs text-muted-foreground">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
