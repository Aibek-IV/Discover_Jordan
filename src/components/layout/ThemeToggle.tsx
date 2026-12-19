"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const buttonClass =
  "inline-flex h-10 w-10 items-center justify-center text-text transition-colors duration-200 hover:text-primary";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  // The theme is unknown on the server; render only after mounting.
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Same-size placeholder prevents layout shift & hydration mismatch.
    return <span aria-hidden="true" className={buttonClass} />;
  }

  const isDark = resolvedTheme === "dark";
  const label = `Switch to ${isDark ? "light" : "dark"} mode`;

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={buttonClass}
    >
      {isDark ? (
        <Sun className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
      ) : (
        <Moon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
      )}
    </button>
  );
}
