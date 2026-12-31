import * as React from "react";
import { cn } from "../../utils/cn";

export type ToastVariant = "default" | "success" | "warning" | "destructive";

export interface ToastOptions {
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: ToastVariant;
  /** Auto-dismiss delay in milliseconds (0 disables auto-dismiss). */
  duration?: number;
}

export interface ToastItem extends ToastOptions {
  id: string;
}

interface ToastContextValue {
  toasts: ToastItem[];
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | undefined>(
  undefined
);

const variantClasses: Record<ToastVariant, string> = {
  default: "border-border bg-background text-foreground",
  success: "border-emerald-500/40 bg-background text-foreground",
  warning: "border-amber-500/40 bg-background text-foreground",
  destructive: "border-destructive bg-destructive text-destructive-foreground",
};

export interface ToastProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: ToastVariant;
  title?: React.ReactNode;
  description?: React.ReactNode;
  onDismiss?: () => void;
}

/**
 * Individual toast notification card.
 */
export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    { className, variant = "default", title, description, onDismiss, ...props },
    ref
  ) => (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-auto flex w-full max-w-sm items-start justify-between gap-3 rounded-lg border p-4 shadow-lg",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <div className="space-y-1">
        {title && <div className="text-sm font-semibold">{title}</div>}
        {description && (
          <div className="text-xs opacity-90">{description}</div>
        )}
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={onDismiss}
          className="rounded px-1.5 py-0.5 text-xs opacity-70 hover:opacity-100"
        >
          ✕
        </button>
      )}
    </div>
  )
);
Toast.displayName = "Toast";

export interface ToastProviderProps {
  children: React.ReactNode;
}

/**
 * Provides toast notification state and renders the toast viewport.
 */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const counterRef = React.useRef(0);

  const dismiss = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback(
    (options: ToastOptions) => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;
      const duration = options.duration ?? 4000;
      setToasts((prev) => [...prev, { ...options, id }]);

      if (duration > 0 && typeof window !== "undefined") {
        window.setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  const value = React.useMemo(
    () => ({ toasts, toast, dismiss }),
    [toasts, toast, dismiss]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2"
      >
        {toasts.map((item) => (
          <Toast
            key={item.id}
            variant={item.variant}
            title={item.title}
            description={item.description}
            onDismiss={() => dismiss(item.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/**
 * Hook to trigger or dismiss toast notifications within a ToastProvider.
 */
export function useToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within <ToastProvider>");
  }
  return ctx;
}
