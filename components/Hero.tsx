"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="px-6 py-24 md:py-32 grid lg:grid-cols-2 gap-16 items-center bg-white">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <span className="inline-block px-4 py-1.5 bg-primary-fixed text-on-primary-fixed-variant rounded-full text-sm font-semibold mb-6">
          REVOLUTIONIZING CREATOR ECONOMY
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
          Monetize every second, <span className="text-primary-container">not just the click.</span>
        </h1>
        <p className="text-lg text-secondary mb-10 leading-relaxed">
          Stop relying on fickle sponsors and low-CPM ads. StreamPulse introduces pay-per-minute broadcasting—giving your audience premium access while you earn real-time income for every viewer, every moment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-primary-container text-on-primary px-8 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-transform active:scale-95 shadow-xl shadow-primary-container/20">
            Join the Revolution
          </button>
          <button className="border-2 border-outline-variant text-on-surface px-8 py-4 rounded-xl font-semibold hover:scale-[1.02] transition-transform active:scale-95">
            Watch Demo
          </button>
        </div>
        <div className="mt-12 flex items-center gap-4 text-secondary">
          <div className="flex -space-x-3">
            <Image
              className="w-10 h-10 rounded-full border-2 border-background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1ha_dFiJ3YbYIywczyeT7Nr4nqNIOgiPZ036Mpc9wAz-eenYjPJRgnV9TCKaiw41XjSqf9HMjwH9-7GYXQt_wjWErpCge88eyQ7FAaPdR-lR62gG5dSKC39QbAOz_DXls0qY7_1JqkERW9rnNt1RnqItF-zCAG1zQtfphvvUl11_4zPwLfh92BWpESQndL62sIZ7tstaM-Sw3L3CIjFaCW4L9zEHwOShbIBBj-L5yE-PUj2MEF6wGRMDVrRALm6ZCcf10hSK6YQ"
              alt="Creator 1"
              width={40}
              height={40}
            />
            <Image
              className="w-10 h-10 rounded-full border-2 border-background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8w46rfuNIBpiXXOZ10TddvUPikWip8H1X2k6E8PSpqRa4raAqzRe_CPSXVHtPUqpMIjg3FOjmJymaiSwyqFBX22_a2ofY4dLW_415vV1CfF42w4lsn6eZwkbBLj7CFgj30FxoJvW0nom5ywqbPfFcB851nfU7dGcGqD4sYYYwFa-9FmDMSAbSvZe_E49DbG54IY-KorEonyFsEPXQJ8TUFHILO1ewKTl0FdkT8WfRbkqafYxWtxKevUD0NJzB2JJZ_4oWdQoRJQ"
              alt="Creator 2"
              width={40}
              height={40}
            />
            <Image
              className="w-10 h-10 rounded-full border-2 border-background"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDxxJhbPcRZZMT3bj-RhVgPRGg_m2nNu8zVtecLYmitus9G-xAbWW8dSrNIgYihI6eTqcwY88sqek8MnnEcsVNHK4TQqUTem4AB0fynTlfAKtJniBGdF-P7fbOt6YzdLbZ9vrKZh1O2XKYH2XQB5Hf9rBub4LnLlehB93GSqO9L1fnxLzDQ29TjU1S1cnG1U9kGuVKm6pswTX6AyMvvrCUrrkPrh8kMtopzyFI65Je0M37qC4Js9sF858Vcbo2J0ij-paF8mtWog"
              alt="Creator 3"
              width={40}
              height={40}
            />
          </div>
          <span className="text-sm font-semibold">Trusted by 2,400+ pro creators</span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative group"
      >
        <div className="absolute -inset-4 bg-primary-container/10 rounded-[2rem] blur-2xl group-hover:bg-primary-container/20 transition-colors"></div>
        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-white/50">
          <Image
            className="w-full aspect-[4/5] object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6juv-iGLYE9C3uxacqk69YmzmVffd3NbWEzGlS5iyq0MP_sBvrgRmw6xWAOclX6nq_0R2FwEH6QVOypmFVHUHWVMe5-bo3q6MkZkRWV3EmwC9M6YxkFfxW2_wSCDscl-A2t9if41p2nfbwCun04wrKLL5inzQ_KvYuH-LBgpYKvC7ZVqddoohI75uj5AyK5Hu3SkuUQewWGLr6mh_KVDM3FtA9bqDK6couYw1J_oiYWvvJzIiCPufD6PD0N6c3MQipRfRDHD4mg"
            alt="Professional streamer setup"
            width={600}
            height={750}
          />
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-6 right-6 flex items-center gap-2 bg-primary-container text-white px-4 py-2 rounded-full font-bold text-sm"
          >
            <span className="w-2 h-2 bg-white rounded-full"></span>
            LIVE
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
