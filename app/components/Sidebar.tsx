
"use client";

import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  return (
    <div className={`bg-white dark:bg-gray-800 p-6 ${open ? "w-64" : "w-20"} transition-all duration-300`}>
      <h1 className="text-xl font-bold text-gray-800 dark:text-white">Dashboard</h1>
      <button
        className="mt-4 text-gray-600 dark:text-gray-200"
        onClick={() => setOpen(!open)}
      >
        Toggle
      </button>
    </div>
  );
}
