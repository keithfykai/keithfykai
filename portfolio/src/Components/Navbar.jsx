import { useEffect, useState } from "react";
import Eddy from "../assets/Eddy.png";
import { NavLink } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { to: "/keithfykai/", label: "Home", end: true },
  { to: "/keithfykai/projects", label: "Projects" },
];

export function Navbar() {
  const [themeMode, setThemeMode] = useState(
    () => document.documentElement.dataset.theme || "system"
  );

  useEffect(() => {
    if (themeMode === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = themeMode;
    }
    try {
      localStorage.setItem("portfolio-theme", themeMode);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }, [themeMode]);

  return (
    <header className="sticky top-0 z-20 px-4 pt-3 pointer-events-none">
      <nav
        className="glass-float pointer-events-auto mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-4 pr-2"
        aria-label="Global"
      >
        <img className="h-10 w-auto" src={Eddy} alt="eddy the mascot (i made him during a hackathon) :D" />

        <div className="flex items-center gap-1">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors ${
                  isActive ? "glass-bead text-foreground" : "text-subtle hover:text-foreground"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <ThemeToggle mode={themeMode} onModeChange={setThemeMode} />
        </div>
      </nav>
    </header>
  );
}
