"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-primary-container rounded-[3rem] p-16 md:p-24 text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-black/10 rounded-full blur-3xl"></div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 relative z-10">
          Ready to own your time?
        </h2>
        <p className="text-lg text-white/80 max-w-xl mx-auto mb-12 relative z-10">
          Join thousands of creators who have ditched the subscription model for a fairer, more transparent way to earn.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
          <button className="bg-white text-primary-container px-10 py-5 rounded-2xl font-semibold hover:bg-surface-container transition-colors shadow-2xl">
            Join the Revolution
          </button>
          <button className="bg-primary-container border-2 border-white/30 text-white px-10 py-5 rounded-2xl font-semibold hover:bg-white/10 transition-colors">
            Talk to an Expert
          </button>
        </div>
      </motion.div>
    </section>
  );
}
