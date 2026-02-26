"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Sun, Download } from "lucide-react";

export default function Header() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    { name: "Market", href: "#market" },
    {
      name: "Spot",
      href: "#",
      dropdown: [
        { name: "Classic", desc: "Traditional currency trading mode" },
        { name: "Advanced", desc: "Provide professionals with a larger chart trading area" },
        { name: "Margin", desc: "Maximum support 3 times leverage" },
      ],
    },
    {
      name: "Futures",
      href: "#",
      dropdown: [
        { name: "Futures", desc: "Support up to 125 times financial derivatives" },
        { name: "Contract follow-up", desc: "Make money with the world's top trader" },
      ],
    },
    {
      name: "AIEX",
      href: "#",
      dropdown: [{ name: "AIEX", desc: "AIEX trading platform" }],
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background-secondary border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path
                d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2z"
                fill="#c9a962"
              />
              <path
                d="M10 12h12l-2 8H12l-2-8z"
                fill="#000"
              />
            </svg>
            <span className="text-xl font-bold text-white">FYNOR</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm text-text-secondary hover:text-white transition-colors"
                >
                  {item.name}
                  {item.dropdown && <ChevronDown className="w-4 h-4" />}
                </button>

                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-background-card border border-border-dark rounded-lg shadow-xl py-2 z-50">
                    {item.dropdown.map((subItem) => (
                      <button
                        key={subItem.name}
                        type="button"
                        className="w-full px-4 py-3 text-left hover:bg-background-secondary transition-colors"
                      >
                        <div className="text-sm font-medium text-white">{subItem.name}</div>
                        <div className="text-xs text-text-muted mt-0.5">{subItem.desc}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm text-text-secondary hover:text-white transition-colors"
            >
              Log In
            </Link>
            <Link href="/register" className="btn-gold text-sm py-2 px-6">
              Sign Up
            </Link>
            <button type="button" className="hidden md:flex items-center gap-2 text-sm text-text-secondary hover:text-white transition-colors">
              <Download className="w-4 h-4" />
              Download
            </button>
            <button type="button" className="p-2 text-text-secondary hover:text-white transition-colors">
              <Sun className="w-5 h-5" />
            </button>
            <button type="button" className="text-sm text-text-secondary hover:text-white transition-colors">
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
