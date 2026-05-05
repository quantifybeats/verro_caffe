"use client";

import * as React from "react";
import { Coffee } from "lucide-react";

const NAV_LINKS = [
  { name: "Menu", href: "#menu" },
  { name: "Schedule", href: "#schedule" },
  { name: "About", href: "#about" },
  { name: "Location", href: "#location" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-divider transition-all duration-300 py-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 text-2xl font-serif font-bold tracking-wide text-primary-text hover:text-accent transition-colors"
          >
            <Coffee className="w-7 h-7 text-accent" />
            <span>VERO CAFFÈ</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-secondary-text hover:text-primary-text transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
