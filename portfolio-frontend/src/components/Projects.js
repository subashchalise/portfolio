"use client";
import { motion } from "framer-motion";
import {
  Terminal,
  Shield,
  Database,
  ChevronRight,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

// Icon Helper mapping to your real 'title' field
const getIcon = (title) => {
  const t = title?.toLowerCase() || "";
  if (t.includes("directory")) return <Terminal size={20} />;
  if (t.includes("security")) return <Shield size={20} />;
  if (t.includes("ticketing")) return <Database size={20} />;
  return <Cpu size={20} />;
};

export default function Projects({ projects }) {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-[#EEF2FF] flex flex-col items-center"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* STANDARDIZED HEADER */}
        <div className="mb-20 text-center flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-black text-blue-600 uppercase tracking-[0.6em] mb-4"
          >
            Project Portfolio
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-[#1d1d1f] tracking-tighter"
          >
            Recent <span className="text-blue-600">Projects.</span>
          </motion.h3>
        </div>

        {/* ELITE SYSTEM BLADES */}
        <div className="max-w-5xl mx-auto flex flex-col gap-4">
          {!projects || projects.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                No active deployments found.
              </p>
            </div>
          ) : (
            projects.map((project, i) => (
              <motion.div
                key={project._id || i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-transparent hover:bg-white py-10 px-8 md:px-12 rounded-[40px] border border-transparent hover:border-gray-100 hover:shadow-[0_20px_60px_rgba(0,0,0,0.03)] transition-all duration-500 cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
              >
                {/* Subtle Divider Line (Hidden on hover) */}
                <div className="absolute top-0 left-12 right-12 h-[1px] bg-[#1d1d1f]/5 group-hover:opacity-0 transition-opacity duration-300"></div>

                {/* LEFT: Index & Content */}
                <div className="flex items-start md:items-center gap-8 md:gap-12 flex-1">
                  <span className="text-sm font-black text-blue-600/20 group-hover:text-blue-600 tracking-[0.2em] transition-colors duration-500 mt-1 md:mt-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
                      {project.technologies?.[0] || "System Admin"}
                    </p>
                    <h4 className="text-2xl md:text-3xl font-black text-[#1d1d1f] tracking-tighter group-hover:translate-x-3 transition-transform duration-500 leading-tight">
                      {project.title}
                    </h4>
                  </div>
                </div>

                {/* RIGHT: Action Node */}
                <div className="flex items-center gap-6 self-end md:self-auto">
                  {/* Text fades in on hover */}
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 hidden md:block">
                    View Project
                  </span>

                  {/* Icon Box */}
                  <div className="w-14 h-14 rounded-full bg-white md:bg-transparent md:border md:border-gray-200 group-hover:border-transparent group-hover:bg-blue-600 text-blue-600 group-hover:text-white shadow-sm md:shadow-none group-hover:shadow-lg group-hover:shadow-blue-600/20 flex items-center justify-center transition-all duration-500 relative overflow-hidden">
                    {/* Primary Icon */}
                    <div className="absolute inset-0 flex items-center justify-center group-hover:-translate-y-10 transition-transform duration-500">
                      {getIcon(project.title)}
                    </div>

                    {/* Hover Arrow (Slides up from bottom) */}
                    <div className="absolute inset-0 flex items-center justify-center translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>

                {/* Optional: Clickable Link Wrapper */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10"
                  >
                    <span className="sr-only">View {project.title}</span>
                  </a>
                )}
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
