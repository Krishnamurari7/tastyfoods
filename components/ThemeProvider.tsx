"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Initialize state based on the value from localStorage on the client side
  // or default to "light" for SSR/initial render.
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  // --- Theme application logic ---
  // This effect runs whenever the 'theme' state changes.
  useEffect(() => {
    if (!mounted) return; // Only run after the initial mount-time effect

    // 1. Update the document element class based on the current state.
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // 2. Persist the theme choice to localStorage.
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  // --- Initial load logic ---
  useEffect(() => {
    setMounted(true);
    
    // Check if localStorage is available (client-side)
    if (typeof window !== 'undefined' && window.localStorage) {
        const savedTheme = localStorage.getItem("theme") as Theme | null;
        
        // Use saved theme, or check system preference, otherwise default to "light".
        let initialTheme: Theme = "light";

        if (savedTheme) {
            initialTheme = savedTheme;
        } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            // Optional: check system preference if no theme is saved
            initialTheme = "dark";
        }
        
        setTheme(initialTheme);
        
        // **CRITICAL FIX**: Apply the initial class immediately to prevent FOUC (Flash of Unstyled Content).
        if (initialTheme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }
  }, []); // Empty dependency array means this runs only once on mount

  const toggleTheme = () => {
    // This will trigger the main theme application useEffect
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}