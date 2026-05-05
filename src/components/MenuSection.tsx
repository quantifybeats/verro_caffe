"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";

const MENU_ITEMS = [
  {
    name: "Cappuccino",
    description: "Classic Italian coffee with perfectly frothed milk and a rich espresso base.",
    price: "₹400",
  },
  {
    name: "Dates Latte",
    description: "Our signature latte infused with natural sweetness of premium dates.",
    price: "₹450",
  },
  {
    name: "Mango Toast",
    description: "Freshly toasted sourdough topped with mascarpone and seasonal mangoes.",
    price: "₹500",
  },
  {
    name: "Pasta",
    description: "Handcrafted pasta tossed in an authentic Italian sauce with fresh herbs.",
    price: "₹600",
  },
  {
    name: "Mocktails",
    description: "Refreshing zero-proof beverages crafted with fresh fruits and aromatics.",
    price: "₹450",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] } },
};

export function MenuSection() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-background border-t border-divider">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl text-left mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-text mb-6">
            Signature Offerings
          </h2>
          <p className="text-lg text-secondary-text font-light tracking-wide leading-relaxed">
            Experience our carefully curated menu, featuring the finest ingredients and authentic flavors.
          </p>
        </div>

        {/* Menu Grid - No messy cards, clean typography only */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
        >
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group flex flex-col cursor-pointer"
            >
              <div className="flex justify-between items-baseline border-b border-divider pb-4 mb-4 group-hover:border-accent transition-colors duration-300">
                <h3 className="text-2xl font-serif font-bold text-primary-text group-hover:text-accent transition-colors duration-300">
                  {item.name}
                </h3>
                <span className="text-accent font-medium font-sans">
                  {item.price}
                </span>
              </div>
              <p className="text-secondary-text leading-relaxed font-light text-base">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
