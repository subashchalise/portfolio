"use client";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function Hero({ profile }) {
  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center items-center px-6 pt-32 pb-20 bg-[#EEF2FF] overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto w-full relative z-10 flex flex-col items-center">
        {/* 1. LOCATION BADGE (System Status Style) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-[#1d1d1f]/5 shadow-sm mb-10"
        >
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </div>
          <span className="text-[9px] font-black text-[#1d1d1f] uppercase tracking-[0.3em]">
            London, Ontario
          </span>
        </motion.div>

        {/* 2. MAIN TYPOGRAPHY */}
        <div className="text-center max-w-5xl mb-16 flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[10px] md:text-xs font-black text-blue-600 uppercase tracking-[0.6em] mb-6"
          >
            IT Support & System Administrator
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl sm:text-7xl md:text-[5.5rem] lg:text-[7rem] font-black text-[#1d1d1f] tracking-tighter leading-[0.9] mb-8"
          >
            Subash <span className="text-blue-600">Chalise.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl font-bold text-gray-500 max-w-2xl leading-relaxed"
          >
            A dedicated IT Support Professional and emerging Systems
            Administrator. I deliver proactive problem-solving, reliable user
            support, and secure infrastructure management for modern corporate
            teams.
          </motion.p>
        </div>

        {/* 3. ELITE METRIC CARDS (Bento Box Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
        >
          {/* Card 1: Experience */}
          <div className="bg-white/60 backdrop-blur-md rounded-[35px] p-10 border border-white shadow-[0_20px_40px_rgba(0,0,0,0.02)] hover:bg-white hover:shadow-xl transition-all duration-500 flex flex-col items-center justify-center text-center group cursor-default">
            <h4 className="text-6xl font-black text-[#1d1d1f] tracking-tighter mb-2 group-hover:scale-110 transition-transform duration-500">
              03
            </h4>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">
              Years Exp.
            </p>
          </div>

          {/* Card 2: Specialization (Perfectly Centered) */}
          <div className="bg-white/60 backdrop-blur-md rounded-[35px] p-10 border border-white shadow-[0_20px_40px_rgba(0,0,0,0.02)] hover:bg-white hover:shadow-xl transition-all duration-500 flex flex-col items-center justify-center text-center group cursor-default">
            <h4 className="text-3xl md:text-4xl font-black text-[#1d1d1f] tracking-tighter mb-2 group-hover:scale-105 transition-transform duration-500">
              IT Operations
            </h4>
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em]">
              Specialist
            </p>
          </div>

          {/* Card 3: Action / CTA */}
          <a
            href="#projects"
            className="bg-blue-600 rounded-[35px] p-10 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
          >
            {/* Background Decor */}
            <div className="absolute -right-6 -bottom-6 text-white/10 group-hover:text-white/20 transition-colors duration-500 group-hover:scale-110">
              <ShieldCheck size={140} strokeWidth={1} />
            </div>

            <div className="relative z-10">
              <p className="text-white text-lg font-bold leading-tight mb-8">
                I build <span className="text-white/70 italic">seamless</span>
                <br /> IT infrastructures.
              </p>
              <div className="flex items-center gap-3 text-[10px] font-black text-white uppercase tracking-[0.3em]">
                View Projects
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-blue-600 transition-colors duration-500">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
