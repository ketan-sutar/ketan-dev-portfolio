import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Logo"
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="text-white text-lg font-semibold">
            Ketan
          </span>
        </div>

        {/* Center Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <li className="text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer transition">
            Projects
          </li>
          <li className="hover:text-white cursor-pointer transition">
            About
          </li>
          <li className="hover:text-white cursor-pointer transition">
            Contact
          </li>
        </ul>

        {/* CTA Button */}
        <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition">
          Let’s Connect
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
