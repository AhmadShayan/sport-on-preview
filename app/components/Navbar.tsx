"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { business } from "../data";

const links = [
  { href: "#about", label: "About" },
  { href: "#training", label: "Training" },
  { href: "#gallery", label: "Facility" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <motion.header initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark/95 backdrop-blur-xl border-b border-accent-500/30" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-accent-500 flex items-center justify-center skew-x-[-6deg]">
            <span className="display text-dark text-2xl skew-x-[6deg]">SO</span>
          </div>
          <div className="leading-none">
            <div className="display text-xl text-chalk tracking-tight">SPORT ON</div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-accent-400 mt-1 font-semibold">Clifton</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-xs uppercase tracking-[0.2em] font-semibold text-chalk/75 hover:text-accent-400 transition">{l.label}</a>
          ))}
          <a href={`tel:${business.phoneIntl}`} className="bg-accent-500 hover:bg-accent-400 text-dark px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition skew-x-[-3deg]">
            <span className="inline-block skew-x-[3deg]">Free Trial</span>
          </a>
        </nav>

        <button className="md:hidden text-chalk p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="md:hidden bg-charcoal border-t border-accent-500/30 overflow-hidden">
          <div className="flex flex-col px-6 py-6 gap-1">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3 text-chalk font-semibold uppercase tracking-[0.15em] text-sm border-b border-smoke">{l.label}</a>
            ))}
            <a href={`tel:${business.phoneIntl}`} className="bg-accent-500 text-dark text-center py-4 font-bold uppercase tracking-[0.15em] mt-3">Call {business.phone}</a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
