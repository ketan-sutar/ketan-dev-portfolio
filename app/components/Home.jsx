"use client";
import React from "react";
import { FaSearch, FaGithub, FaLinkedin } from "react-icons/fa";
import FloatingCard from "../components/FloatingCard";
import Image from "next/image";

const Home = () => {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 lg:px-20">
      <div className="w-full max-w-7xl flex flex-col lg:flex-col items-center justify-between gap-20">
        {/* LEFT TEXT SECTION */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            I'm, <span className="text-yellow-400">Ketan</span> 👋
          </h1>

          <p className="text-gray-400 max-w-lg">
            A Full-Stack Developer specializing in creating scalable,
            user-friendly web applications with modern technologies.
          </p>
        </div>

        {/* RIGHT VISUAL SECTION */}
        <div className="relative lg:w-1/2 flex items-center justify-center">
          {/* LEFT FLOATING CARD */}
          <FloatingCard />

          <div className="relative w-80 h-80 rounded-full p-2 bg-white/10 backdrop-blur-xl shadow-xl">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/mypic.png"
                alt="Ketan Sutar"
                fill
                priority
                className="object-cover object-[50%_10%]"
              />
            </div>
          </div>

          {/* RIGHT FLOATING SEARCH */}

          {/* NAME TAG */}
          <div className="absolute bottom-10 right-16 bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            India,Mumbai
          </div>

          {/* SOCIALS */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-lg px-6 py-3 rounded-xl flex gap-6 shadow-lg">
            <FaGithub className="text-xl hover:text-yellow-400 cursor-pointer" />
            <FaLinkedin className="text-xl hover:text-yellow-400 cursor-pointer" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
