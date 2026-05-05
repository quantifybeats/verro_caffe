"use client";

import * as React from "react";
import { motion, Variants } from "framer-motion";
import { MapPin, Phone, Navigation } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] } }
};

export function LocationSection() {
  const address = "Plot No.36, Himayat Sagar Rd, Himayatnagar, Hyderabad, Telangana 500075, India";
  const phone = "+91 97017 50099";
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5681640106466!2d78.475458!3d17.385044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99002dd9f095%3A0x286ff00e57ba5e!2sHimayatnagar%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;

  return (
    <section id="location" className="py-24 md:py-32 bg-background border-t border-divider relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          
          {/* Contact Details - Left Aligned */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 lg:max-w-md w-full"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-text mb-6">
              Find Us
            </h2>
            <p className="text-lg text-secondary-text font-light mb-12 leading-relaxed">
              Visit our café in the heart of Himayatnagar for your perfect coffee escape.
            </p>
            
            <div className="space-y-10">
              {/* Address */}
              <div className="flex gap-6">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm tracking-widest uppercase font-medium text-secondary-text mb-2">Location</h3>
                  <p className="text-primary-text leading-relaxed font-light">
                    {address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-6">
                <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="text-sm tracking-widest uppercase font-medium text-secondary-text mb-2">Contact</h3>
                  <p className="text-primary-text text-lg font-light">
                    <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-accent transition-colors">
                      {phone}
                    </a>
                  </p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-text text-background font-medium hover:bg-accent transition-colors duration-300"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions
                </a>
                <a
                  href={`tel:${phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-divider text-primary-text hover:bg-surface transition-colors duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Container */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex-1 w-full"
          >
            <div className="relative aspect-square md:aspect-video lg:aspect-[4/3] bg-surface border border-divider p-2">
              <iframe
                src={mapEmbedUrl}
                className="w-full h-full border-0 grayscale invert-[90%] hue-rotate-180 contrast-[90%] opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vero Caffè Location Map"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
