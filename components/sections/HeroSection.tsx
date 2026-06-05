'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Target, Trophy, Swords, Sparkles, ChevronDown, ShieldAlert } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0" />
      
      {/* Animated Glowing Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] z-0 pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[120px] z-0 pointer-events-none" 
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold tracking-wide text-white/90 uppercase">BR & CS PUSHING GUILD</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-6xl md:text-8xl lg:text-[7.5rem] font-bold text-white mb-6 tracking-wider leading-[0.9]"
            >
              R4X <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300 drop-shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                EMPIRE
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-2xl text-muted-foreground font-medium mb-10 max-w-xl"
            >
              Push BR & CS ranks to the limit. Grind daily with the best, dominate the leaderboard, secure the Booyah.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Link
                href="/recruitment"
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-xl overflow-hidden hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transition-all duration-300 text-center"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Swords className="w-5 h-5" /> Join R4X
                </span>
              </Link>
              
              <Link
                href="/leaderboard"
                className="group px-8 py-4 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-sm text-center flex items-center justify-center gap-2"
              >
                <Trophy className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" /> 
                View Rankings
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Visual Composition */}
          <div className="hidden lg:block relative h-[600px] w-full">
            {/* Center abstract shield shape */}
            <motion.div
              animate={{ y: [-10, 10, -10], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-gradient-to-b from-primary/20 to-transparent border border-primary/30 rounded-t-full rounded-b-3xl backdrop-blur-sm flex items-center justify-center"
            >
              <ShieldAlert className="w-32 h-32 text-primary/50" />
            </motion.div>

            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] left-[10%] bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Avg K/D</div>
                <div className="font-heading font-bold text-2xl text-white">4.2+</div>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[25%] right-[5%] bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Highest Rank</div>
                <div className="font-heading font-bold text-2xl text-white">Heroic</div>
              </div>
            </motion.div>
            
            {/* Decoration Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/5 rounded-full border-dashed pointer-events-none"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center text-muted-foreground hidden md:flex cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-xs uppercase tracking-[0.2em] mb-2 font-semibold hover:text-white transition-colors">Explore</span>
        <ChevronDown className="w-5 h-5 opacity-50" />
      </motion.div>
    </section>
  );
}
