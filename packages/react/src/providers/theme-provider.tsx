import * as React from "react";

export type ThemeMode = "light" | "dark" | "system";

export interface ThemeTokens {
  colors?: {
    primary?: string;
    secondary?: string;
    background?: string;
    foreground?: string;
  };
  radius?: {
    default?: string;
  };
}

export interface ThemeContextValue {
  mode: ThemeMode;
  resolvedMode: "light" | "dark";
  setMode: (mode: ThemeMode) => void;
  theme?: ThemeTokens;
}

export const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined
);

export interface ThemeProviderProps {
  children: React.ReactNode;
  defaultMode?: ThemeMode;
  theme?: ThemeTokens;
}

function getSystemMode(): "light" | "dark" {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Provides theme mode state and optional design token overrides to Zapprex UI components.
 */
export function ThemeProvider({
  children,
  defaultMode = "light",
  theme,
}: ThemeProviderProps) {
  const [mode, setMode] = React.useState<ThemeMode>(defaultMode);
  const [systemMode, setSystemMode] = React.useState<"light" | "dark">(
    getSystemMode
  );

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (event: MediaQueryListEvent) => {
      setSystemMode(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  const resolvedMode: "light" | "dark" =
    mode === "system" ? systemMode : mode;

  const style = React.useMemo<React.CSSProperties>(() => {
    const vars: Record<string, string> = {};
    if (theme?.colors?.primary) {
      vars["--zpx-color-primary"] = theme.colors.primary;
    }
    if (theme?.colors?.secondary) {
      vars["--zpx-color-secondary"] = theme.colors.secondary;
    }
    if (theme?.colors?.background) {
      vars["--zpx-color-background"] = theme.colors.background;
    }
    if (theme?.colors?.foreground) {
      vars["--zpx-color-foreground"] = theme.colors.foreground;
    }
    if (theme?.radius?.default) {
      vars["--zpx-radius-default"] = theme.radius.default;
    }
    return vars as React.CSSProperties;
  }, [theme]);

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      mode,
      resolvedMode,
      setMode,
      theme,
    }),
    [mode, resolvedMode, theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={resolvedMode} style={style}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
