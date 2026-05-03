"use client";

import { motion } from "framer-motion";
import { Globe, Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E2DDD3] bg-[#F1EDE4] py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="page-shell flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left"
      >
        <div className="flex flex-col gap-2">
          <span className="text-xl font-bold text-[#FF5F40]">StreamPulse</span>
          <span className="text-sm text-[#4A453E]">
            © 2024 StreamPulse. Professional Broadcast Tools.
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a
            className="text-sm text-[#4A453E] transition-colors hover:text-[#FF5F40]"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-sm text-[#4A453E] transition-colors hover:text-[#FF5F40]"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="text-sm text-[#4A453E] transition-colors hover:text-[#FF5F40]"
            href="#"
          >
            Creator Agreement
          </a>
          <a
            className="text-sm text-[#4A453E] transition-colors hover:text-[#FF5F40]"
            href="#"
          >
            Help Center
          </a>
        </div>
        <div className="flex gap-4">
          <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white transition-transform hover:scale-110">
            <Globe className="h-5 w-5 text-secondary" />
          </div>
          <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white transition-transform hover:scale-110">
            <Users className="h-5 w-5 text-secondary" />
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
