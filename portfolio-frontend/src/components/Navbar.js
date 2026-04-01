"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo -> Scrolls to Top */}
        <Link
          href="/"
          className="text-xl font-black tracking-tighter text-[#1d1d1f]"
        >
          SUBASH<span className="text-blue-600">CHALISE.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#education"
            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#1d1d1f] transition-colors"
          >
            Education
          </Link>
          <Link
            href="#projects"
            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#1d1d1f] transition-colors"
          >
            Projects
          </Link>
          <Link
            href="#certifications"
            className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#1d1d1f] transition-colors"
          >
            Certs
          </Link>

          {/* Contact Button */}
          <Link
            href="#contact"
            className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#1d1d1f] transition-all shadow-md hover:shadow-xl"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </nav>
  );
}
