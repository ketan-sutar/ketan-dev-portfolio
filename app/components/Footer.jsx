import React from "react";
import Image from "next/image";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Logo"
            width={28}
            height={28}
            className="rounded-full"
          />
          <span className="text-white text-sm font-semibold">
            Ketan
          </span>
        </div>

        {/* Copyright */}
        <p className="text-[11px] text-gray-400 text-center">
          © {year} Ketan Sutar
        </p>

        {/* CTA */}
        <button className="rounded-full bg-white text-black px-4 py-1.5 text-xs font-semibold hover:bg-gray-200 transition">
          Connect
        </button>
      </div>
    </footer>
  );
};

export default Footer;
