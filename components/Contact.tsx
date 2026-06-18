"use client";

import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black px-6 py-28 text-white"
    >
      {/* Ambient background glow */}
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />
      
      <Reveal>
        <div className="relative z-10 mx-auto max-w-5xl rounded-[40px] border border-white/10 bg-white/3 p-10 backdrop-blur-xl md:p-16">

          {/* Contact Header */}
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-purple-400">
            Contact
          </p>
          <h2 className="mb-4 text-5xl font-black md:text-6xl">
            Let's Build Together
          </h2>

          <p className="mb-8 text-lg text-gray-400">
            Have an idea? Let's create something amazing.
          </p>

          {/* Contact Form */}
          <form className="space-y-6">

            <input
              placeholder="Your Name"
              className="w-full rounded-2xl border border-white/10 bg-black/30 p-5 text-white outline-none transition duration-300 focus:border-purple-500/50 focus:bg-white/5 focus:ring-1 focus:ring-purple-500/50"
            />

            <input
              placeholder="Email"
              className="w-full rounded-2xl border border-white/10 bg-black/30 p-5 text-white outline-none transition duration-300 focus:border-purple-500/50 focus:bg-white/5 focus:ring-1 focus:ring-purple-500/50"
            />

            <textarea
              rows={6}
              placeholder="Message"
              className="w-full rounded-2xl border border-white/10 bg-black/30 p-5 text-white outline-none transition duration-300 focus:border-purple-500/50 focus:bg-white/5 focus:ring-1 focus:ring-purple-500/50"
            />

            <button
              className="inline-flex rounded-full bg-white px-10 py-5 font-bold text-black transition duration-300 hover:scale-105 hover:bg-purple-500 hover:text-white hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]"
            >
              Send Message
            </button>

          </form>
        </div>
      </Reveal>
    </section>
  );
}