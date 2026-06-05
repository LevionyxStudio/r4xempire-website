'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function RecruitmentCTA() {
  return (
    <section className="py-10 md:py-12 relative z-10 mb-0 pb-0">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-[#111111] border border-amber-500/30 rounded-2xl px-6 py-8 md:px-12 md:py-10 overflow-hidden text-center"
        >
          {/* Inner Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[500px] bg-amber-500/10 blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-wider">
              READY TO <span className="text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">PUSH?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              R4X EMPIRE is recruiting active BR & CS pushers. <br className="hidden md:block" />
              Minimum Heroic rank preferred. <br className="hidden md:block" />
              Think you got what it takes?
            </p>
            
            <Link
              href="/recruitment"
              className="inline-block px-10 py-4 bg-amber-500 text-black font-bold text-xl rounded-xl hover:bg-amber-400 hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all duration-300"
            >
              Apply Now
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
