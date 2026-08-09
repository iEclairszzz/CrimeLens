import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../utils/theme";

export default function ThemeToggle() {
  const [theme, toggleTheme] = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-control mx-6 mb-4 flex w-[calc(100%-3rem)] items-center justify-between rounded-xl border px-4 py-3 text-sm font-medium"
      style={{ background: "var(--bg-card)", borderColor: "var(--border)" }}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={!isDark}
    >
      <span className="flex items-center gap-3">
        {isDark ? <Moon size={17} /> : <Sun size={17} />}
        {isDark ? "Dark mode" : "Light mode"}
      </span>
      <span className="text-xs" style={{ color: "var(--text-muted)" }}>Switch</span>
    </button>
  );
}
