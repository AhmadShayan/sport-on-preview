"use client";
import { motion } from "framer-motion";
import { Star, Flame, ChevronRight, Users } from "lucide-react";
import { business } from "../data";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-dark">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center scale-105" style={{ backgroundImage: "url(/photos/hero.jpg)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/80 to-dark/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/50" />
        <div className="absolute inset-0 stripe-bg" />
      </div>

      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent-500/15 rounded-full blur-[150px] animate-fire-glow" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-700 via-accent-400 to-accent-700" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-screen flex flex-col justify-center pt-32 pb-20">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="inline-flex items-center gap-3 w-fit">
          <div className="h-px w-12 bg-accent-500" />
          <span className="text-accent-400 text-[10px] uppercase tracking-[0.35em] font-bold">Clifton · 73 Members Strong</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="display mt-6 text-[4rem] sm:text-[6rem] lg:text-[8rem] text-chalk max-w-5xl leading-[0.85]">
          Game on.<br /><span className="accent-gradient-text">Every day.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-8 text-chalk/80 text-lg sm:text-xl max-w-xl leading-relaxed">
          73 athletes. 4.4 stars. Clifton's go-to sports and fitness club — where athleticism meets dedication.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#contact" className="group inline-flex items-center gap-3 bg-accent-500 hover:bg-accent-400 text-dark px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition skew-x-[-3deg] shadow-2xl shadow-accent-500/30">
            <span className="inline-flex items-center gap-3 skew-x-[3deg]">
              <Flame size={18} />
              Start Training
              <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
            </span>
          </a>
          <a href="#training" className="inline-flex items-center gap-2 border-2 border-accent-500/40 hover:border-accent-500 text-chalk px-8 py-5 font-bold uppercase tracking-[0.15em] text-sm transition">
            See Programs
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-16 grid grid-cols-3 gap-6 max-w-2xl border-t border-accent-500/20 pt-8">
          <Stat icon={<Star className="fill-accent-400 text-accent-400" size={18} />} value={`${business.rating}★`} label={`${business.reviewCount} reviews`} />
          <Stat icon={<Users className="text-accent-400" size={18} />} value="73+" label="Active members" />
          <Stat icon={<Flame className="text-accent-400" size={18} />} value="Clifton" label="Karachi" />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">{icon}</div>
      <div className="display text-4xl text-chalk">{value}</div>
      <div className="text-xs text-chalk/60 mt-1 uppercase tracking-wider">{label}</div>
    </div>
  );
}
