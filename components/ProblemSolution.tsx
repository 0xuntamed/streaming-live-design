"use client";

import { motion } from "framer-motion";
import { TrendingDown, Bolt, DollarSign } from "lucide-react";

export default function ProblemSolution() {
  return (
    <section className="section-space bg-surface-container">
      <div className="page-shell">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-10"
        >
          <div className="p-12 rounded-4xl bg-white border border-outline-variant/30 shadow-sm">
            <TrendingDown className="text-secondary w-10 h-10 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Subscription Fatigue</h3>
            <p className="text-base text-secondary">
              Users are tired of monthly commitments. They want to pay for what they consume, not for a promise of future content. High churn rates are killing your growth.
            </p>
            <div className="mt-8 pt-8 border-t border-outline-variant/20">
              <div className="flex items-center gap-3 text-error">
                <TrendingDown className="w-5 h-5" />
                <span className="text-sm font-semibold">64% of users skip subscriptions</span>
              </div>
            </div>
          </div>
          <div className="p-12 rounded-4xl bg-primary-container text-on-primary shadow-xl shadow-primary-container/30">
            <Bolt className="text-white w-10 h-10 mb-6" />
            <h3 className="text-2xl font-bold mb-4 text-white">Pay-Per-Minute Freedom</h3>
            <p className="text-base text-on-primary/80">
              Every second counts. Your audience pays a micro-rate while they watch. No commitments, just pure value exchange. Revenue flows as soon as you hit Go Live.
            </p>
            <div className="mt-8 pt-8 border-t border-on-primary/20">
              <div className="flex items-center gap-3 text-white">
                <DollarSign className="w-5 h-5" />
                <span className="text-sm font-semibold">Average $0.45/min earnings per user</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
