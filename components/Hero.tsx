"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="section-space bg-white">
      <div className="page-shell grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex w-full max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left"
        >
          <span className="mb-6 inline-block rounded-full bg-primary-fixed px-4 py-1.5 text-sm font-semibold text-on-primary-fixed-variant">
            REVOLUTIONIZING CREATOR ECONOMY
          </span>
          <h1 className="mb-8 text-4xl font-bold leading-tight md:text-5xl">
            Monetize every second,{" "}
            <span className="text-primary-container">not just the click.</span>
          </h1>
          <p className="mb-10 max-w-xl text-lg leading-relaxed text-secondary">
            Stop relying on fickle sponsors and low-CPM ads. StreamPulse
            introduces pay-per-minute broadcasting, giving your audience premium
            access while you earn real-time income for every viewer, every
            moment.
          </p>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <button className="rounded-xl bg-primary-container px-8 py-4 font-semibold text-on-primary shadow-xl shadow-primary-container/20 transition-transform hover:scale-[1.02] active:scale-95">
              Join the Revolution
            </button>
            <button className="rounded-xl border-2 border-outline-variant px-8 py-4 font-semibold text-on-surface transition-transform hover:scale-[1.02] active:scale-95">
              Watch Demo
            </button>
          </div>
          <div className="mt-12 flex flex-col items-center gap-4 text-center text-secondary sm:flex-row sm:text-left lg:items-center">
            <div className="flex -space-x-3">
              <Image
                className="h-10 w-10 rounded-full border-2 border-background"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1ha_dFiJ3YbYIywczyeT7Nr4nqNIOgiPZ036Mpc9wAz-eenYjPJRgnV9TCKaiw41XjSqf9HMjwH9-7GYXQt_wjWErpCge88eyQ7FAaPdR-lR62gG5dSKC39QbAOz_DXls0qY7_1JqkERW9rnNt1RnqItF-zCAG1zQtfphvvUl11_4zPwLfh92BWpESQndL62sIZ7tstaM-Sw3L3CIjFaCW4L9zEHwOShbIBBj-L5yE-PUj2MEF6wGRMDVrRALm6ZCcf10hSK6YQ"
                alt="Creator 1"
                width={40}
                height={40}
              />
              <Image
                className="h-10 w-10 rounded-full border-2 border-background"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8w46rfuNIBpiXXOZ10TddvUPikWip8H1X2k6E8PSpqRa4raAqzRe_CPSXVHtPUqpMIjg3FOjmJymaiSwyqFBX22_a2ofY4dLW_415vV1CfF42w4lsn6eZwkbBLj7CFgj30FxoJvW0nom5ywqbPfFcB851nfU7dGcGqD4sYYYwFa-9FmDMSAbSvZe_E49DbG54IY-KorEonyFsEPXQJ8TUFHILO1ewKTl0FdkT8WfRbkqafYxWtxKevUD0NJzB2JJZ_4oWdQoRJQ"
                alt="Creator 2"
                width={40}
                height={40}
              />
              <Image
                className="h-10 w-10 rounded-full border-2 border-background"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDxxJhbPcRZZMT3bj-RhVgPRGg_m2nNu8zVtecLYmitus9G-xAbWW8dSrNIgYihI6eTqcwY88sqek8MnnEcsVNHK4TQqUTem4AB0fynTlfAKtJniBGdF-P7fbOt6YzdLbZ9vrKZh1O2XKYH2XQB5Hf9rBub4LnLlehB93GSqO9L1fnxLzDQ29TjU1S1cnG1U9kGuVKm6pswTX6AyMvvrCUrrkPrh8kMtopzyFI65Je0M37qC4Js9sF858Vcbo2J0ij-paF8mtWog"
                alt="Creator 3"
                width={40}
                height={40}
              />
            </div>
            <span className="text-sm font-semibold">
              Trusted by 2,400+ pro creators
            </span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="group relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-primary-container/10 blur-2xl transition-colors group-hover:bg-primary-container/20"></div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/50 shadow-2xl">
            <Image
              className="aspect-[4/5] w-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6juv-iGLYE9C3uxacqk69YmzmVffd3NbWEzGlS5iyq0MP_sBvrgRmw6xWAOclX6nq_0R2FwEH6QVOypmFVHUHWVMe5-bo3q6MkZkRWV3EmwC9M6YxkFfxW2_wSCDscl-A2t9if41p2nfbwCun04wrKLL5inzQ_KvYuH-LBgpYKvC7ZVqddoohI75uj5AyK5Hu3SkuUQewWGLr6mh_KVDM3FtA9bqDK6couYw1J_oiYWvvJzIiCPufD6PD0N6c3MQipRfRDHD4mg"
              alt="Professional streamer setup"
              width={600}
              height={750}
            />
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-primary-container px-4 py-2 text-sm font-bold text-white"
            >
              <span className="h-2 w-2 rounded-full bg-white"></span>
              LIVE
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
