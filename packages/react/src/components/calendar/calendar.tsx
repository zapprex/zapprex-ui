import * as React from "react";
import { cn } from "../../utils/cn";

export interface CalendarProps {
  /** Controlled selected date. */
  value?: Date;
  /** Initial selected date for uncontrolled usage. */
  defaultValue?: Date;
  /** Callback fired when a day is selected. */
  onValueChange?: (date: Date) => void;
  className?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function isSameDay(a?: Date, b?: Date): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * Interactive monthly calendar date selector.
 */
export function Calendar({
  value,
  defaultValue,
  onValueChange,
  className,
}: CalendarProps) {
  const [internalDate, setInternalDate] = React.useState<Date | undefined>(
    defaultValue
  );
  const selected = value !== undefined ? value : internalDate;
  const initialView = selected ?? new Date(2026, 0, 1);

  const [viewYear, setViewYear] = React.useState(initialView.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(initialView.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handleSelectDay = (day: number) => {
    const nextDate = new Date(viewYear, viewMonth, day);
    if (value === undefined) {
      setInternalDate(nextDate);
    }
    onValueChange?.(nextDate);
  };

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const leadingBlanks = Array.from({ length: firstDayOfMonth });
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div
      className={cn(
        "w-full max-w-[280px] rounded-lg border border-border bg-background p-3 text-foreground",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={goPrevMonth}
          className="rounded border border-border px-2 py-1 text-xs hover:bg-muted"
        >
          ‹
        </button>
        <span className="text-sm font-semibold">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={goNextMonth}
          className="rounded border border-border px-2 py-1 text-xs hover:bg-muted"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1 font-medium">
            {day}
          </div>
        ))}
      </div>

      <div role="grid" className="mt-1 grid grid-cols-7 gap-1 text-center">
        {leadingBlanks.map((_, i) => (
          <div key={`blank-${i}`} />
        ))}
        {days.map((day) => {
          const current = new Date(viewYear, viewMonth, day);
          const isSelected = isSameDay(selected, current);
          return (
            <button
              key={day}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectDay(day)}
              className={cn(
                "h-8 w-8 rounded text-xs font-medium transition-colors",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
