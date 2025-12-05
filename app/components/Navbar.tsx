"use client";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="p-4 flex justify-between items-center bg-gray-200 dark:bg-gray-800">
      <h1 className="text-xl font-bold dark:text-white">Dashboard</h1>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="px-4 py-2 rounded bg-gray-800 text-white dark:bg-gray-200 dark:text-black"
      >
        Toggle Theme
      </button>
    </nav>
  );
}
