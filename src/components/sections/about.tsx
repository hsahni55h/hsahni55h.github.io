// © 2024-2026 Himanshu Sahni. Licensed under CC BY-NC 4.0.
// https://github.com/hsahni55h/hsahni55h.github.io — Attribution required.

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about, siteConfig } from "@/content";

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-heading mb-12 tracking-[2px] uppercase flex items-center gap-5"
        >
          About Me
          <span className="flex-1 h-px bg-gradient-to-r from-cyber-border to-transparent" />
        </motion.h2>

        <div className="grid xl:grid-cols-[300px_1fr] gap-12 items-start">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group mx-auto xl:mx-0"
          >
            <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden border border-cyber-border group-hover:border-cyber-cyan transition-colors duration-300">
              <Image
                src={about.image}
                alt={siteConfig.name}
                width={288}
                height={288}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            {about.bio.map((paragraph, i) => (
              <p
                key={i}
                className="text-foreground/90 leading-relaxed sm:text-justify hyphens-auto"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}