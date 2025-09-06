import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext();

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light"); // "light" | "dark"
  const [units, setUnits] = useState("metric"); // "metric" | "imperial"

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleUnits = () => setUnits((u) => (u === "metric" ? "imperial" : "metric"));

  return (
    <PreferencesContext.Provider value={{ theme, toggleTheme, units, toggleUnits }}>
      <div className={theme}>{children}</div>
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}
