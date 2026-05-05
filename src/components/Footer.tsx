"use client";

import * as React from "react";
import { Coffee } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-divider py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Brand & Copyright */}
          <div className="flex flex-col items-start gap-6">
            <a href="#" className="flex items-center gap-3 text-2xl font-serif font-bold tracking-wide text-primary-text hover:text-accent transition-colors">
              <Coffee className="w-7 h-7 text-accent" />
              <span>VERO CAFFÈ</span>
            </a>
            <p className="text-secondary-text font-light leading-relaxed max-w-sm">
              &copy; {currentYear} Vero Caffè. All rights reserved.<br/>
              A premium coffee escape in Hyderabad.
            </p>
          </div>

          {/* Minimal Links Grid */}
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-medium tracking-widest uppercase text-primary-text mb-2">Explore</h4>
              <a href="#menu" className="text-secondary-text hover:text-accent font-light transition-colors">Menu</a>
              <a href="#schedule" className="text-secondary-text hover:text-accent font-light transition-colors">Hours</a>
              <a href="#about" className="text-secondary-text hover:text-accent font-light transition-colors">Story</a>
            </div>
            
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-medium tracking-widest uppercase text-primary-text mb-2">Social</h4>
              <a href="#" className="text-secondary-text hover:text-accent font-light transition-colors">Instagram</a>
              <a href="#" className="text-secondary-text hover:text-accent font-light transition-colors">Facebook</a>
              <a href="#" className="text-secondary-text hover:text-accent font-light transition-colors">Twitter</a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
