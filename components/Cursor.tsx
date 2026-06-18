"use client";

import { useEffect, useState } from "react";

export default function Cursor() {
    const [pos, setPos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const move = (e: MouseEvent) => {
            setPos({
                x: e.clientX,
                y: e.clientY,
            });
        };
        window.addEventListener("mousemove", move);
        return () => {
            window.removeEventListener("mousemove", move);
        };
    }, []);

    return (
        <>
            <div
                className="pointer-events-none fixed z-999 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                style={{
                    left: pos.x,
                    top: pos.y,
                }}
            />
            <div
                className="pointer-events-none fixed z-998 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 transition duration-100"
                style={{
                    left: pos.x,
                    top: pos.y,
                }}
            />
        </>


    );
}
