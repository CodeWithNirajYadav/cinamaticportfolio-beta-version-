"use client";

import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaArrowDown,
} from "react-icons/fa";

export default function Hero() {
    return (<section
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white"
    >
        {/* VIDEO */} <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-30"
        > <source
                src="https://www.pexels.com/download/video/2887463/"
                type="video/mp4"
            /> </video>

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60" />

        {/* GLOW */}
        <div className="absolute inset-0">
            <div className="absolute left-0 top-0 h-125 w-125 rounded-full bg-blue-600/20 blur-[180px]" />
            <div className="absolute bottom-0 right-0 h-125 w-125 rounded-full bg-purple-600/20 blur-[180px]" />
        </div>

        {/* GRID */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-size-[80px_80px]" />

        {/* CONTENT */}
        <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center px-6 text-center">

            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
            >
                <p className="mb-6 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-xs uppercase tracking-[0.5em] text-blue-400">
                    Frontend Developer
                </p>
            </motion.div>

            <motion.h1
                initial={{
                    opacity: 0,
                    y: 80,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    duration: 1,
                }}
                className="bg-linear-to-br from-white via-white to-gray-500 bg-clip-text text-6xl font-black uppercase leading-none text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] md:text-[150px]"
            >
                NIRAJ
            </motion.h1>

            <motion.h2
                initial={{
                    opacity: 0,
                }}
                animate={{
                    opacity: 1,
                }}
                transition={{
                    delay: 0.3,
                }}
                className="text-4xl font-light tracking-[14px] text-gray-300 md:text-7xl"
            >
                YADAV
            </motion.h2>

            <motion.p
                initial={{
                    opacity: 0,
                }}
                animate={{
                    opacity: 1,
                }}
                transition={{
                    delay: 0.6,
                }}
                className="mt-8 max-w-3xl text-lg leading-8 text-gray-300"
            >
                Building cinematic digital experiences using
                React, Next.js, TypeScript and modern UI.
            </motion.p>

            <motion.div
                initial={{
                    opacity: 0,
                }}
                animate={{
                    opacity: 1,
                }}
                transition={{
                    delay: 0.8,
                }}
                className="mt-12 flex flex-wrap justify-center gap-4"
            >
                <a
                    href="#projects"
                    className="rounded-full bg-white px-8 py-4 font-bold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                >
                    View Projects
                </a>
                <a
                    href="#contact"
                    className="rounded-full border border-white/20 px-8 py-4 font-bold transition duration-300 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                >
                    Contact Me
                </a>
            </motion.div>

            {/* SOCIAL LINKS */}
            <div className="mt-10 flex gap-6 text-2xl text-gray-300">
                <FaGithub className="cursor-pointer hover:text-white" />
                <FaLinkedin className="cursor-pointer hover:text-blue-400" />
            </div>

            {/* SCROLL INDICATOR */}
            <div className="mt-16 animate-bounce text-xl">
                <FaArrowDown />
            </div>

        </div>
    </section>


    );
}
