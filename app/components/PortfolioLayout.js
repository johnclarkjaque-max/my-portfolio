
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function PortfolioLayout({ children }) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Education", path: "/education" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[#FCF7FE] text-[#30203A] dark:bg-[#17121C] dark:text-white transition-colors duration-300">

        <nav className="sticky top-0 z-50 bg-white dark:bg-[#211927] border-b border-[#E9B3FB]">

          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4">

            <Link
              href="/"
              className="text-2xl font-bold text-[#B56BD0]"
            >
              MyPortfolio.
            </Link>

            <div className="flex flex-wrap items-center gap-4">

              {links.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm font-medium transition ${
                    pathname === link.path
                      ? "text-[#B56BD0] border-b-2 border-[#E9B3FB] pb-1"
                      : "text-[#66536F] dark:text-slate-300 hover:text-[#B56BD0]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-lg bg-[#E9B3FB] text-[#30203A] hover:bg-[#D79BEA] transition"
              >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
              </button>

            </div>
          </div>
        </nav>

        <main className="min-h-[75vh]">
          {children}
        </main>

        <footer className="border-t border-[#E9B3FB] py-6 text-center">

          <p className="text-sm text-[#806D88] dark:text-slate-400">
            © 2026 MyPortfolio. All Rights Reserved.
          </p>

        </footer>

      </div>
    </div>
  );
}
