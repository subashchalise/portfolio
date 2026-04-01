"use client";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Award, Calendar } from 'lucide-react';

export default function Education({ education }) {
  const techFocus = [
    ["Swift", "React Native", "Firebase", "Azure Mobile"],
    ["C#", ".NET Core", "Software Eng.", "Algorithms"]
  ];

  return (
    <section id="education" className="py-24 px-6 bg-gradient-to-b from-white via-slate-50 to-slate-100/50 relative overflow-hidden">
      
      {/* Continuing the Atmosphere */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-50/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
       <div className="mb-16 text-center flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-black text-blue-600 uppercase tracking-[0.6em] mb-4"
          >
            Academic Journey
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-[#1d1d1f] tracking-tighter"
          >
            My <span className="text-blue-600">Education.</span>
          </motion.h3>
        </div>

        <div className="relative">
          {/* Central Liquid Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-100 via-gray-100 to-transparent"></div>

          <div className="space-y-32">
            {education?.map((edu, i) => {
              const isEven = i % 2 === 0;
              const dateRange = `${edu.startDate?.split('-')[0]} — ${edu.endDate?.split('-')[0]}`;
              
              return (
                <div key={i} className="relative flex flex-col md:flex-row items-center justify-between gap-12 group">
                  
                  {/* MAIN CARD */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className={`w-full md:w-[45%] ${isEven ? 'md:text-right' : 'md:text-left order-last'}`}
                  >
                    <div className="bg-white/40 backdrop-blur-xl p-10 rounded-[50px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-all duration-700">
                      <div className={`flex items-center gap-4 mb-6 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                          <GraduationCap size={28} />
                        </div>
                        <div>
                          <h4 className="text-2xl font-black text-[#1d1d1f] tracking-tight">{edu.degree}</h4>
                          <p className="text-blue-600 font-bold text-sm mt-1">{edu.institution}</p>
                        </div>
                      </div>
                      <div className={`flex items-center gap-4 text-gray-400 ${isEven ? 'md:justify-end' : ''}`}>
                        <MapPin size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">{edu.location || "Ontario, Canada"}</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* CENTER NODE */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-blue-600 z-10 group-hover:scale-150 group-hover:bg-blue-600 transition-all duration-500"></div>

                  {/* MASTERY PANEL (Now including the Date) */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className={`hidden md:flex w-[45%] flex-col gap-6 ${isEven ? 'items-start' : 'items-end'}`}
                  >
                    {/* Integrated Date Marker */}
                    <div className={`flex flex-col ${isEven ? 'items-start' : 'items-end'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar size={12} className="text-blue-500" />
                        <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">Session</span>
                      </div>
                      <span className="text-3xl font-black text-[#1d1d1f] tracking-tighter opacity-20 group-hover:opacity-100 transition-opacity duration-700">
                        {dateRange}
                      </span>
                    </div>

                    {/* Tags Section */}
                    <div className={`flex flex-col gap-3 ${isEven ? 'items-start' : 'items-end'}`}>
                      <div className="flex items-center gap-2">
                        <Award className="text-blue-500" size={14} />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em]">Core Mastery</span>
                      </div>
                      <div className={`flex flex-wrap gap-2 ${isEven ? 'justify-start' : 'justify-end'}`}>
                        {(techFocus[i] || ["IT Support", "Infrastructure"]).map((tech, j) => (
                          <span key={j} className="px-5 py-2 rounded-full bg-white/50 border border-gray-100 text-[10px] font-bold text-gray-500 uppercase tracking-wider group-hover:text-blue-600 group-hover:border-blue-200 transition-all duration-500">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Mobile Only Date (Kept for small screens where the Mastery Panel is hidden) */}
                  <div className="md:hidden text-[11px] font-mono font-bold text-gray-300 uppercase tracking-[0.5em] mb-4">
                    {dateRange}
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}