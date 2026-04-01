"use client";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Sparkles, Terminal } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#EEF2FF] relative overflow-hidden flex flex-col items-center">
      
      {/* 1. ATMOSPHERIC DEPTH: Soft, premium ambient glows */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-white/60 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-4xl w-full relative z-10">
        
        {/* 2. HEADER: Human-centric and Professional */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[11px] font-black text-blue-600 uppercase tracking-[0.6em] mb-6"
          >
            Available for New Opportunities
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black text-[#1d1d1f] tracking-tighter"
          >
            Let's build <span className="text-blue-600 italic">together.</span>
          </motion.h3>
        </div>

        {/* 3. THE COMPACT MODULE: High-end glass interaction card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white/40 backdrop-blur-3xl rounded-[50px] border border-white shadow-[0_40px_100px_rgba(0,0,0,0.03)] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* LEFT SIDE: Clean Interaction Zone */}
            <div className="lg:col-span-7 p-8 md:p-14 border-r border-[#1d1d1f]/5 flex flex-col justify-center">
              <form className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Name</label>
                    <input 
                      type="text" 
                      placeholder="Subash Chalise" 
                      className="w-full bg-transparent border-b border-[#1d1d1f]/10 py-2 text-sm font-bold text-[#1d1d1f] outline-none focus:border-blue-600 transition-all placeholder:text-gray-300" 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Email</label>
                    <input 
                      type="email" 
                      placeholder="hello@world.com" 
                      className="w-full bg-transparent border-b border-[#1d1d1f]/10 py-2 text-sm font-bold text-[#1d1d1f] outline-none focus:border-blue-600 transition-all placeholder:text-gray-300" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Message</label>
                  <textarea 
                    rows="2" 
                    placeholder="How can I empower your team?" 
                    className="w-full bg-transparent border-b border-[#1d1d1f]/10 py-2 text-sm font-bold text-[#1d1d1f] outline-none focus:border-blue-600 transition-all placeholder:text-gray-300 resize-none" 
                  />
                </div>
                
                <div className="flex justify-center pt-6">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileActive={{ scale: 0.95 }}
                    type="submit"
                    className="bg-[#1d1d1f] text-white px-14 py-5 rounded-full text-[11px] font-black uppercase tracking-[0.3em] flex items-center gap-4 shadow-2xl hover:bg-blue-600 transition-all"
                  >
                    Send Message <Send size={16} />
                  </motion.button>
                </div>
              </form>
            </div>

            {/* RIGHT SIDE: Axis-Aligned Info Nodes */}
            <div className="lg:col-span-5 bg-white/20 p-8 md:p-14 flex flex-col justify-center space-y-12">
              
              {/* Status Section */}
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 border border-white group-hover:scale-110 transition-transform duration-500">
                  <Sparkles size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Status</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                  </div>
                  <p className="text-[13px] font-black text-[#1d1d1f]">Open To Work</p>
                </div>
              </div>

              {/* Location Section */}
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 border border-white group-hover:scale-110 transition-transform duration-500">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 block">Location</span>
                  <p className="text-[13px] font-black text-[#1d1d1f]">London, Ontario, CA</p>
                </div>
              </div>

              {/* Direct Access Section */}
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 flex-shrink-0 rounded-2xl bg-white shadow-sm flex items-center justify-center text-blue-600 border border-white group-hover:scale-110 transition-transform duration-500">
                  <Terminal size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Direct_Access</span>
                  </div>
                  <a href="mailto:subashchalise08@gmail.com" className="text-[13px] font-black text-[#1d1d1f] hover:text-blue-600 transition-colors">
                    subashchalise08@gmail.com
                  </a>
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}