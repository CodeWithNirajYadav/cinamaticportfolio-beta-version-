"use client";

import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Ending() {
return (

<section className="relative overflow-hidden bg-black py-28 text-white">

<div className="overflow-hidden border-y border-white/10 py-8">

<div className="animate-[marquee_20s_linear_infinite] whitespace-nowrap text-[90px] font-black uppercase text-white/5">

Frontend Developer • React • Next.js • TypeScript • Laravel • Portfolio • Frontend Developer • React • Next.js •

</div>

</div>

<div className="mx-auto mt-24 max-w-6xl px-6 text-center">

<h2 className="mb-5 text-5xl font-black md:text-8xl">
READY TO BUILD?
</h2>

<p className="mx-auto max-w-2xl text-lg text-gray-400">
Let's create modern and cinematic digital experiences.
</p>

<div className="mt-10 flex justify-center gap-5">

<a href="#contact" className="rounded-full bg-white px-8 py-4 font-bold text-black transition hover:scale-105">
  Start Project
</a>

<a
href="#home"
className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:bg-white/10"
>

Back To Top </a>

</div>

<div className="mt-14 flex justify-center gap-8 text-3xl text-gray-400">

<FaGithub className="cursor-pointer hover:text-white" />

<FaLinkedin className="cursor-pointer hover:text-blue-400" />

<FaArrowUp className="cursor-pointer hover:text-white" />

</div>

<p className="mt-16 text-sm text-gray-500">
© 2026 Niraj Yadav
</p>

</div>

</section>
);
}
