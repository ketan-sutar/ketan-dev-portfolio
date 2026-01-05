import React from "react";
import { MoveRight } from "lucide-react";

const LastPage = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden text-white">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-500 to-teal-600" />

      {/* Silhouette Overlay (optional image later) */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Big Outline Text */}
      <h1
        className="absolute inset-0 flex items-center justify-center text-[12vw] font-extrabold uppercase tracking-[-5px] select-none text-center pointer-events-none text-transparent"
        style={{
          WebkitTextStroke: "2px rgba(255,255,255,0.35)",
        }}
      >
        LET’S WORK
        <br />
        TOGETHER
      </h1>

      <div className="relative z-10 flex items-center justify-center h-full">
        <button className="w-20 h-20 rounded-full bg-yellow-400 flex items-center justify-center text-black shadow-xl transition-transform duration-300 hover:scale-105">
          <MoveRight size={45} strokeWidth={2.4} />
        </button>
      </div>
    </section>
  );
};

export default LastPage;
