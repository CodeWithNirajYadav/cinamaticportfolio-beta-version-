"use client";

import { useEffect, useState } from "react";
import Reveal from "./Reveal";

// Array of achievements/stats to display
const stats = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Projects Built" },
  { value: 10, suffix: "+", label: "Tech Stack" },
  { value: 100, suffix: "%", label: "Responsive UI" },
];

// Custom Counter component for animating numbers from 0 to target
function Counter({
  end,
  suffix,
}: {
  end: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1800; // Total animation duration in ms
    const fps = 16; // Roughly 60 frames per second
    const increment = end / (duration / fps);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        // Clear interval once the target is reached
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-black px-6 py-28 text-white">
      <div className="absolute left-0 top-10 h-100 w-100 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-100 w-100 rounded-full bg-purple-600/10 blur-[150px]" />

      <Reveal>
        <div className="relative z-10 mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <p className="mb-4 text-sm uppercase tracking-[0.5em] text-blue-400">
              Achievements
            </p>

            <h2 className="text-5xl font-black md:text-7xl">
              Numbers Tell Story
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-4xl border border-white/10 bg-white/3 p-10 text-center backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/5 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
              >
                <div className="absolute inset-0 -z-10 bg-linear-to-br from-blue-500/0 via-transparent to-purple-500/0 transition duration-500 group-hover:from-blue-500/10 group-hover:to-purple-500/10" />
                <h3 className="mb-3 text-6xl font-black text-white transition group-hover:scale-110">
                  <Counter end={item.value} suffix={item.suffix} />
                </h3>

                <p className="text-sm uppercase tracking-widest text-gray-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="group relative mt-24 overflow-hidden rounded-[40px] border border-white/10 bg-linear-to-r from-blue-950/40 via-black to-purple-950/30 p-10 text-center transition duration-500 hover:border-white/20 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] md:p-16">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <p className="mb-4 text-sm uppercase tracking-[0.5em] text-blue-400">
              Available Now
            </p>

            <h2 className="mb-5 text-4xl font-black md:text-6xl">
              Let's Build Something Amazing
            </h2>

            <p className="mx-auto mb-8 max-w-2xl text-gray-400">
              Available for modern web development, frontend dashboards,
              CRM systems and portfolio projects.
            </p>

            <a
              href="#contact"
              className="inline-flex rounded-full bg-white px-10 py-5 font-bold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
            >
              Hire Me
            </a>
          </div>

        </div>
      </Reveal>
    </section>
  );
}