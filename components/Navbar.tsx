"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
      className="fixed left-0 top-0 z-50 w-full px-4"
    >
      <div className="mx-auto mt-5 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-black/30 px-6 py-4 backdrop-blur-xl transition-colors duration-500 hover:bg-black/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
        {/* Logo */}
        <h1 className="text-sm font-black tracking-[6px] text-white">
          NIRAJ
        </h1>

        {/* Desktop Links */}
        <div className="hidden gap-8 text-sm font-medium text-gray-300 md:flex">
          <a href="#home" className="transition hover:text-blue-400 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">Home</a>
          <a href="#projects" className="transition hover:text-blue-400 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">Projects</a>
          <a href="#contact" className="transition hover:text-blue-400 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">Contact</a>
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black transition duration-300 hover:scale-105 hover:bg-blue-500 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
        >
          Hire Me
        </a>
      </div>
    </motion.nav>
  );
}