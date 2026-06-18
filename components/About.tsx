"use client";

import Reveal from "./Reveal";

// Array of technical skills
const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Laravel", "REST API", "Framer Motion", "Figma"];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-black px-6 py-28 text-white">
      {/* Ambient glowing backgrounds */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[150px]" />

      <Reveal>
        <div className="relative z-10 mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          {/* Left Column: Heading */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.4em] text-blue-400">
              About Me
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">
              I build clean & cinematic web interfaces.
            </h2>
          </div>

          {/* Right Column: Bio & Skills */}
          <div>
            <p className="text-lg leading-8 text-gray-400">
              I am Niraj Yadav, a Frontend Developer working with React, Next.js,
              TypeScript and Tailwind CSS. I create responsive dashboards, CRM
              panels, portfolio websites and modern business web apps.
            </p>

            {/* Skills Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="cursor-default rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-gray-300 transition duration-300 hover:scale-105 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}