"use client";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, ShieldCheck, Zap } from 'lucide-react';

export default function Certifications({ certs }) {
  return (
    // REDUCED: py-32 -> py-20 to pull sections closer
    <section id="certifications" className="py-20 px-6 bg-white relative overflow-hidden">
      
      {/* 1. Subtle Background Transition */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-[#EEF2FF] to-transparent opacity-40"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* 2. COMPACT HEADER: Reduced margin-bottom */}
        <div className="mb-16 text-center flex flex-col items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-black text-blue-600 uppercase tracking-[0.6em] mb-4"
          >
            Credentials
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-[#1d1d1f] tracking-tighter"
          >
            Professional <span className="text-blue-600">Certs.</span>
          </motion.h3>
        </div>

        {/* 3. TIGHT GRID: Smaller cards and closer gaps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {certs?.map((cert, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative bg-[#F8F9FA] p-8 rounded-[35px] border border-gray-100 shadow-sm hover:shadow-xl hover:bg-white transition-all duration-500 overflow-hidden"
            >
              <div className="flex flex-col h-full">
                {/* Top Status Row */}
                <div className="flex justify-between items-start mb-6">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white border border-gray-100">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-600"></span>
                    </span>
                    <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Verified</span>
                  </div>
                  <BadgeCheck size={18} className="text-gray-200 group-hover:text-blue-600 transition-colors" />
                </div>

                {/* Main Content: Tighter spacing */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-blue-600 shadow-sm border border-gray-50 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-[#1d1d1f] leading-tight group-hover:text-blue-600 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Action Link: Pushed to bottom */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-1.5 text-gray-400">
                      <ShieldCheck size={14} className="text-blue-600" />
                      <span className="text-[9px] font-bold uppercase tracking-tight">Active Credential</span>
                   </div>
                   {cert.credentialUrl && (
                    <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-blue-600 transition-colors">
                      <ExternalLink size={16} />
                    </a>
                   )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4. COMPACT ACCREDITATION BAR: One-line layout to save vertical space */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-[10px] font-black text-[#1d1d1f] uppercase tracking-[0.3em]">
            Authorized Partner Accreditations
          </p>
          <div className="flex gap-8 items-center text-blue-600 opacity-60 group-hover:opacity-100">
             <div className="flex items-center gap-2">
                <ShieldCheck size={20} />
                <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Secure</span>
             </div>
             <div className="flex items-center gap-2">
                <Award size={20} />
                <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Certified</span>
             </div>
             <div className="flex items-center gap-2">
                <Zap size={20} />
                <span className="text-[8px] font-black uppercase tracking-widest text-gray-400">Validated</span>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}