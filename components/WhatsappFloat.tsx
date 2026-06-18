"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappFloat() {
    return (<a
        href="https://wa.me/919170045165"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-999 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_0_50px_rgba(37,211,102,.45)] transition hover:scale-110"
    >
        <FaWhatsapp size={34} />
        <span className="absolute -top-2 -right-2 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500"></span>
        </span>
    </a>
    );
}
