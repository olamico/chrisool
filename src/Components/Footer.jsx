import React from "react";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#020617] border-t border-slate-800/60 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Brand Side */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-white tracking-tighter italic mb-2">
              CHRIS<span className="text-blue-500">OOL</span> TECH
            </h2>
            <p className="text-slate-500 text-sm max-w-xs">
              Empowering the next generation of African developers with
              world-class technical skills.
            </p>
          </div>

          {/* Quick Links / Back to Top */}
          <button
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors"
          >
            <div className="p-3 border border-slate-800 rounded-full group-hover:border-blue-500 transition-colors">
              <ArrowUp
                size={20}
                className="group-hover:-translate-y-1 transition-transform"
              />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold">
              Back to top
            </span>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-slate-400 text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-bold">Chrisool Tech School</span> —
            All rights reserved.
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-sm italic">
            <span>Designed with care</span>
            <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
            <span>Built for learners</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
