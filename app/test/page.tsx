"use client";

import { useTheme } from "next-themes";

export default function TestPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center
                    bg-white dark:bg-black text-black dark:text-white gap-6">

      <h1 className="text-3xl font-bold">Dark Mode Test</h1>

      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="px-6 py-3 rounded bg-gray-800 text-white dark:bg-gray-200 dark:text-black"
      >
        Toggle Theme
      </button>
    </div>
  );
}
