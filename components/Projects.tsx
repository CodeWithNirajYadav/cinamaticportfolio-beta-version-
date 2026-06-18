"use client";

import Reveal from "./Reveal";

// Array of featured projects
const projects = [
  {
    title: "ES Manufacturing Panel",
    desc: "Production, orders, inventory, BOM and workflow management system built using Laravel and Next.js.",
    tech: ["Next.js", "Laravel", "Tailwind", "MySQL"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    link: "#",
  },
  {
    title: "WhatsApp CRM",
    desc: "Lead capture, WhatsApp chat management and CRM dashboard for sales workflow.",
    tech: ["React", "REST API", "CRM"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    link: "#",
  },
  {
    title: "ATS Resume Builder",
    desc: "Modern ATS friendly resume builder with clean templates and PDF download.",
    tech: ["Next.js", "Tailwind", "PDF"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    link: "#",
  },
  {
    title: "R&D Management System",
    desc: "Internal project, version and team management dashboard for product development.",
    tech: ["React", "Laravel", "Dashboard"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-black px-6 py-32 text-white">
      <Reveal>
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <p className="mb-4 text-sm uppercase tracking-[0.5em] text-blue-400">Selected Work</p>

          <h2 className="mb-14 text-5xl font-black md:text-7xl">Featured Projects</h2>

          {/* Projects List */}
          <div className="space-y-10">
            {projects.map((project, index) => (
              <Reveal key={project.title}>
                {/* Project Card */}
                <div className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/3">
                  <div className="absolute inset-0 z-10 bg-linear-to-r from-black via-black/80 to-transparent transition-opacity duration-500 group-hover:opacity-80" />

                  {/* Project Image */}
                  <img src={project.image} alt={project.title} className="h-105 w-full object-cover opacity-60 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />

                  <div className="absolute inset-0 z-20 flex items-end p-8 md:p-10">
                    <div className="max-w-xl">
                      <p className="mb-3 text-sm text-blue-400">0{index + 1}</p>

                      <h3 className="mb-5 text-3xl font-black md:text-4xl">{project.title}</h3>

                      <p className="mb-6 text-sm leading-7 text-gray-300 md:text-base">{project.desc}</p>

                      {/* Tech Stack Tags */}
                      <div className="mb-8 flex flex-wrap gap-3">
                        {project.tech.map((item) => (
                          <span key={item} className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs text-gray-200 backdrop-blur-md transition duration-300 hover:border-blue-500/50 hover:bg-blue-500/20 hover:text-blue-300">
                            {item}
                          </span>
                        ))}
                      </div>

                      <a href={project.link} className="inline-flex rounded-full bg-white px-7 py-4 font-bold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.3)]">
                        View Project
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}