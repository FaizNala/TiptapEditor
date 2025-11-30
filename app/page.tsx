"use client"
import { useState, useEffect } from "react";

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true)
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    setLoading(false)
  })

  const handleThemeChange = () => {
    const updatedTheme = theme == "light" ? "dark" : "light";
    setTheme(updatedTheme);
    document.documentElement.setAttribute("data-theme", updatedTheme)
    localStorage.setItem("theme", updatedTheme)

  }

  return (
    loading ? (
      <div className="h-screen flex items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-md"></span>
      </div>
    ) : (
      <div className="h-screen flex items-center justify-center bg-base-100">
        <input type="checkbox" className="toggle theme-controller" checked={theme === "dark"} onChange={handleThemeChange}/>
      </div>
    )
  );
}
