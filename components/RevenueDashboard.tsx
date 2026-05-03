"use client";

import { motion } from "framer-motion";
import { Zap, Users } from "lucide-react";

export default function RevenueDashboard() {
  return (
    <section className="section-space bg-white">
      <div className="page-shell section-stack">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-header"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Your Revenue in Real-Time
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            See exactly how much you&apos;re making every single second. Our
            aggressive analytics help you optimize your content for maximum
            viewer retention.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-3"
        >
          {/* Metrics Card */}
          <div className="lg:col-span-1 p-8 rounded-4xl bg-surface-container-lowest border border-outline-variant/20 shadow-lg">
            <div className="mb-8">
              <span className="text-sm text-secondary uppercase tracking-widest block mb-1">
                Today&apos;s Earnings
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold">$1,240.82</span>
                <span className="text-primary-container font-semibold">+12%</span>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-surface-container rounded-xl">
                <div>
                  <span className="block text-sm text-secondary">Active Rate</span>
                  <span className="text-2xl font-bold">$0.45/min</span>
                </div>
                <Zap className="text-primary-container w-6 h-6" />
              </div>
              <div className="flex justify-between items-center p-4 bg-surface-container rounded-xl">
                <div>
                  <span className="block text-sm text-secondary">Total Viewers</span>
                  <span className="text-2xl font-bold">4,812</span>
                </div>
                <Users className="text-primary-container w-6 h-6" />
              </div>
            </div>
          </div>
          {/* Chart Card */}
          <div className="lg:col-span-2 p-8 rounded-4xl bg-surface-container-lowest border border-outline-variant/20 shadow-lg overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-xl font-bold">Growth Velocity</h4>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-surface-container rounded-lg text-xs font-bold">
                  LIVE
                </span>
                <span className="px-3 py-1 bg-primary-container/10 text-primary-container rounded-lg text-xs font-bold">
                  AGGRESSIVE
                </span>
              </div>
            </div>
            <div className="flex-grow flex items-end">
              <svg className="w-full h-48" viewBox="0 0 400 150">
                <defs>
                  <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#FF5F40" stopOpacity="0.3"></stop>
                    <stop offset="100%" stopColor="#FF5F40" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <motion.path
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  d="M0,130 Q50,120 80,140 T150,80 T220,110 T300,40 T400,20"
                  fill="none"
                  stroke="#FF5F40"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path d="M0,130 Q50,120 80,140 T150,80 T220,110 T300,40 T400,20 V150 H0 Z" fill="url(#chartGradient)"></path>
                <circle cx="300" cy="40" fill="#FF5F40" r="6"></circle>
                <circle cx="400" cy="20" fill="#FF5F40" r="6"></circle>
              </svg>
            </div>
            <div className="mt-8 grid grid-cols-4 gap-4 text-center">
              <div className="bg-surface-container/30 py-2 rounded-lg">
                <span className="text-sm text-secondary">08:00</span>
              </div>
              <div className="bg-surface-container/30 py-2 rounded-lg">
                <span className="text-sm text-secondary">12:00</span>
              </div>
              <div className="bg-surface-container/30 py-2 rounded-lg">
                <span className="text-sm text-secondary">16:00</span>
              </div>
              <div className="bg-primary-container/10 py-2 rounded-lg border border-primary-container/20">
                <span className="text-sm text-primary-container font-bold">NOW</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
