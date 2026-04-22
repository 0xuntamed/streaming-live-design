"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="  top-0 w-full z-50 bg-[#F9F7F2]/80 backdrop-blur-xl border-b border-[#E2DDD3] shadow-sm"
    >
      <div className="px-6 py-4 flex justify-between items-center w-full">
        <div className="flex items-center gap-8">
          <span className="text-2xl font-bold text-[#FF5F40] tracking-tighter">
            StreamPulse
          </span>
          <div className="hidden md:flex gap-6 items-center">
            <a
              className="text-base tracking-tight text-[#FF5F40] font-semibold border-b-2 border-[#FF5F40] pb-1 hover:scale-[1.02] transition-all duration-200"
              href="#"
            >
              Browse
            </a>
            <a
              className="text-base tracking-tight text-[#4A453E] hover:scale-[1.02] hover:text-[#FF5F40] transition-all duration-200"
              href="#"
            >
              How it Works
            </a>
            <a
              className="text-base tracking-tight text-[#4A453E] hover:scale-[1.02] hover:text-[#FF5F40] transition-all duration-200"
              href="#"
            >
              Pricing
            </a>
            <a
              className="text-base tracking-tight text-[#4A453E] hover:scale-[1.02] hover:text-[#FF5F40] transition-all duration-200"
              href="#"
            >
              Creators
            </a>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-base tracking-tight text-[#4A453E] px-4 py-2 hover:scale-[1.02] hover:text-[#FF5F40] transition-all duration-200 active:scale-95 duration-100 hidden sm:block">
            Log In
          </button>
          <button className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-semibold hover:scale-[1.02] transition-all duration-200 active:scale-95 duration-100">
            Start Streaming
          </button>
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden px-6 py-4 bg-[#F9F7F2]/95 backdrop-blur-xl border-t border-[#E2DDD3]"
        >
          <div className="flex flex-col gap-4">
            <a className="text-base tracking-tight text-[#FF5F40] font-semibold" href="#">
              Browse
            </a>
            <a className="text-base tracking-tight text-[#4A453E]" href="#">
              How it Works
            </a>
            <a className="text-base tracking-tight text-[#4A453E]" href="#">
              Pricing
            </a>
            <a className="text-base tracking-tight text-[#4A453E]" href="#">
              Creators
            </a>
            <button className="text-base tracking-tight text-[#4A453E] py-2">
              Log In
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
