
import React from "react";
import "./ThemeToggle.css";

const ThemeToggle = ({ theme, setTheme }) => {
  return (
    <button
      className="theme-toggle"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
};

export default ThemeToggle;
