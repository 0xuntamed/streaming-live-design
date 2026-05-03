"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="section-space">
      <div className="page-shell">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[3rem] bg-primary-container p-10 text-center md:p-16 lg:p-24"
        >
          <div className="absolute right-0 top-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-96 w-96 rounded-full bg-black/10 blur-3xl"></div>
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
              Ready to own your time?
            </h2>
            <p className="mb-12 max-w-xl text-lg text-white/80">
              Join thousands of creators who have ditched the subscription model
              for a fairer, more transparent way to earn.
            </p>
            <div className="flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row sm:gap-6">
              <button className="rounded-2xl bg-white px-10 py-5 font-semibold text-primary-container shadow-2xl transition-colors hover:bg-surface-container">
                Join the Revolution
              </button>
              <button className="rounded-2xl border-2 border-white/30 bg-primary-container px-10 py-5 font-semibold text-white transition-colors hover:bg-white/10">
                Talk to an Expert
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
