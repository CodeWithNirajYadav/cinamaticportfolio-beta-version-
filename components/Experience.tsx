"use client";

import Reveal from "./Reveal";

// Timeline data for experience section
const timeline = [
  {
    year: "2024",
    title: "Frontend Developer",
    company: "Electronic Spices",
  },
  {
    year: "2025",
    title: "React + Next.js",
    company: "CRM & Manufacturing",
  },
  {
    year: "2026",
    title: "Advanced Frontend",
    company: "Modern Web Systems",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-black px-6 py-28 text-white">
      {/* Background ambient glow */}
      <div className="absolute left-1/2 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[150px]" />
      
      <Reveal>
        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Section Header */}
          <p className="mb-3 text-sm uppercase tracking-[0.4em] text-blue-400">
            Experience
          </p>
          <h2 className="mb-14 text-5xl font-black md:text-7xl">
            Journey
          </h2>
          
          {/* Vertical Timeline */}
          <div className="relative space-y-8 border-l border-white/10 pl-6 md:pl-10">
            {timeline.map((item) => (
              <Reveal key={item.year}>
                {/* Timeline Card */}
                <div className="group relative rounded-3xl border border-white/10 bg-white/3 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:bg-white/5 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]">
                  {/* Timeline Dot */}
                  <div className="absolute -left-8.25 top-10 h-4 w-4 rounded-full border-4 border-black bg-blue-500 transition duration-500 group-hover:scale-150 md:-left-12.25" />
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <h3 className="text-2xl font-bold text-white transition duration-300 group-hover:text-blue-400">
                      {item.title}
                    </h3>
                    <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm font-bold text-blue-400">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-4 text-lg leading-relaxed text-gray-400">
                    {item.company}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}