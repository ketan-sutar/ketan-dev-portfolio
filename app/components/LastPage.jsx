"use client";
import React, { useRef, useState } from "react";
import Cursor from "./Curosor";

const LastPage = () => {
  const [isActive, setIsActive] = useState(false);
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden text-white"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-500 to-teal-600" />
      <div className="absolute inset-0 bg-black/60" />

      {/* ✅ MASK WRAPPER */}
      <div
        onMouseEnter={() => setIsActive(true)}
        onMouseLeave={() => setIsActive(false)}
        className="masked-wrapper absolute inset-0 flex items-center justify-center"
      >
        <h1
          className="text-[10vw] font-extrabold uppercase text-center text-transparent"
          style={{ WebkitTextStroke: "2px rgba(255,255,255,0.35)" }}
        >
          LET’S WORK
          <br />
          TOGETHER
        </h1>
      </div>

      <Cursor isActive={isActive} containerRef={sectionRef} />
    </section>
  );
};

export default LastPage;
