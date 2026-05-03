"use client";

import { motion } from "framer-motion";
import { Bolt, Share2 } from "lucide-react";

export default function Features() {
  return (
    <section className="section-space bg-surface-container-low">
      <div className="page-shell">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 flex flex-col items-center gap-8 rounded-4xl border border-outline-variant/10 bg-white p-10 shadow-sm md:flex-row"
          >
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">Inbuilt Wallet</h3>
              <p className="text-base text-secondary">
                Instant settlement for creators. Your earnings are available for withdrawal the moment your stream ends. Powered by global micro-payment rails.
              </p>
            </div>
            <div className="w-full md:w-64 bg-surface-container rounded-2xl p-6">
              <div className="space-y-4">
                <div className="h-4 w-2/3 bg-outline-variant/30 rounded"></div>
                <div className="h-8 w-full bg-primary-container rounded"></div>
                <div className="flex justify-between">
                  <div className="h-4 w-1/4 bg-outline-variant/30 rounded"></div>
                  <div className="h-4 w-1/4 bg-outline-variant/30 rounded"></div>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-10 rounded-4xl bg-white border border-outline-variant/10 shadow-sm"
          >
            <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 text-primary">
              <Bolt className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Micro-payments</h3>
            <p className="text-base text-secondary">
              Frictionless transactions as low as $0.01 per minute. High-frequency, low-barrier entry.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-10 rounded-4xl bg-white border border-outline-variant/10 shadow-sm"
          >
            <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center mb-6 text-primary">
              <Share2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-4">Viral Distribution</h3>
            <p className="text-base text-secondary">
              Smart-clip technology automatically shares your best moments across social platforms.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 rounded-4xl border border-outline-variant/10 bg-white p-10 shadow-sm"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Audience Heatmaps</h3>
                <p className="text-base text-secondary">
                  Visualize exactly when your viewers are most engaged and where they are dropping off.
                </p>
              </div>
              <div className="w-32 h-32 bg-surface-container rounded-full flex items-center justify-center border-4 border-primary-container/20">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 bg-primary-container rounded-full"
                ></motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
