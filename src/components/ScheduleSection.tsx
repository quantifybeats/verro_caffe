"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { motion, Variants } from "framer-motion";

const SCHEDULE_DATA = [
  { day: "Monday", open: "9:00 AM", close: "10:00 PM" },
  { day: "Tuesday", open: "9:00 AM", close: "10:00 PM" },
  { day: "Wednesday", open: "9:00 AM", close: "10:00 PM" },
  { day: "Thursday", open: "9:00 AM", close: "10:00 PM" },
  { day: "Friday", open: "9:00 AM", close: "10:00 PM" },
  { day: "Saturday", open: "9:00 AM", close: "11:00 PM", highlight: true },
  { day: "Sunday", open: "9:00 AM", close: "11:00 PM", highlight: true },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] } }
};

export function ScheduleSection() {
  return (
    <section id="schedule" className="py-24 md:py-32 bg-background border-t border-divider relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Text Content - Left Aligned */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 lg:max-w-lg"
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <Clock className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium tracking-widest uppercase text-secondary-text">Hours</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-text mb-6 leading-tight">
              Always Time <br className="hidden md:block"/> for Coffee
            </h2>
            <p className="text-lg text-secondary-text leading-relaxed font-light">
              Whether you are looking for an early morning boost, a midday escape, or a late-night retreat, our doors are open. We extend our hours on weekends to serve your perfect cup.
            </p>
          </motion.div>

          {/* Minimal Table */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 w-full"
          >
            <div className="border-t border-divider">
              {SCHEDULE_DATA.map((row) => (
                <div 
                  key={row.day}
                  className={`flex items-center justify-between py-5 border-b border-divider group transition-colors duration-300 hover:bg-surface/50 ${
                    row.highlight ? "text-accent" : "text-primary-text"
                  }`}
                >
                  <span className="font-serif text-lg tracking-wide w-1/3">
                    {row.day}
                  </span>
                  <div className="flex items-center justify-between w-2/3 max-w-xs font-sans text-secondary-text group-hover:text-primary-text transition-colors duration-300">
                    <span>{row.open}</span>
                    <span className="text-divider px-4">—</span>
                    <span>{row.close}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
