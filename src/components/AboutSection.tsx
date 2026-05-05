"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] } }
};

export function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background border-t border-divider relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-16 lg:gap-24">
          
          {/* Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 w-full"
          >
            <div className="relative aspect-[4/5] md:aspect-square lg:aspect-[4/5] w-full max-w-md bg-surface border border-divider">
              <div
                className="absolute inset-2 border border-divider/50 grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 hover:mix-blend-normal transition-all duration-700"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1789&auto=format&fit=crop')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          </motion.div>

          {/* Text Content - Left Aligned */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 lg:pt-12"
          >
            <span className="text-accent font-medium tracking-widest uppercase text-sm mb-6 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-text leading-tight mb-8">
              More Than Just <br />
              a Coffee Shop
            </h2>
            
            <p className="text-lg text-secondary-text leading-relaxed font-light mb-12">
              At <strong className="font-semibold text-primary-text">Vero Caffè</strong>, we believe in creating moments. Designed with Italian minimalism and sophisticated dark accents, our space is your perfect sanctuary.
            </p>
            
            <div className="grid gap-8">
              <div className="border-l-2 border-accent pl-6">
                <h4 className="font-serif text-xl font-bold text-primary-text mb-2">Peaceful Ambience</h4>
                <p className="text-secondary-text font-light leading-relaxed">A relaxing environment perfect for work, reading, or intimate conversations.</p>
              </div>
              <div className="border-l-2 border-divider pl-6 hover:border-accent transition-colors duration-300">
                <h4 className="font-serif text-xl font-bold text-primary-text mb-2">Friendly Staff</h4>
                <p className="text-secondary-text font-light leading-relaxed">Our team is dedicated to making every visit special and personalized.</p>
              </div>
              <div className="border-l-2 border-divider pl-6 hover:border-accent transition-colors duration-300">
                <h4 className="font-serif text-xl font-bold text-primary-text mb-2">Premium Hangout</h4>
                <p className="text-secondary-text font-light leading-relaxed">The ideal spot to gather with friends in the heart of Himayatnagar.</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
