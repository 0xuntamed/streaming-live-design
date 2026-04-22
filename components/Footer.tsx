"use client";

import { motion } from "framer-motion";
import { Globe, Users } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F1EDE4] w-full py-12 px-6 border-t border-[#E2DDD3]">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-center gap-6"
      >
        <div className="flex flex-col gap-2">
          <span className="text-xl font-bold text-[#FF5F40]">StreamPulse</span>
          <span className="text-sm text-[#4A453E]">
            © 2024 StreamPulse. Professional Broadcast Tools.
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a
            className="text-sm text-[#4A453E] hover:text-[#FF5F40] transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-sm text-[#4A453E] hover:text-[#FF5F40] transition-colors"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="text-sm text-[#4A453E] hover:text-[#FF5F40] transition-colors"
            href="#"
          >
            Creator Agreement
          </a>
          <a
            className="text-sm text-[#4A453E] hover:text-[#FF5F40] transition-colors"
            href="#"
          >
            Help Center
          </a>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
            <Globe className="text-secondary w-5 h-5" />
          </div>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
            <Users className="text-secondary w-5 h-5" />
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
