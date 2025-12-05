"use client";

import { ReactNode, useEffect, useState } from "react";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <html lang="en">
      <body className="bg-white dark:bg-black text-black dark:text-white">
        <button
          className="p-2 border rounded"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          Toggle Theme
        </button>
        {children}
      </body>
    </html>
  );
}
