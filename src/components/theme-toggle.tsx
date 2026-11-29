"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return <button className="btn btn-plain" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
    {mounted && (theme === "dark" ? <Sun size={17}/> : <Moon size={17}/>)}
  </button>;
}