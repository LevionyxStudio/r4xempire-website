'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldAlert, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Members', path: '/members' },
    { name: 'Recruitment', path: '/recruitment' },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50"
    >
      {/* Main Navbar Container */}
      <div className="relative flex justify-between items-center overflow-hidden bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl md:rounded-full px-4 py-3 md:px-6 md:py-4 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
        {/* Subtle inner glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-2 group">
          <div className="relative w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:border-primary/50 bg-[#111111] border border-white/20">
            <div className="absolute inset-0 bg-primary/20 blur-md group-hover:bg-primary/40 transition-colors duration-500" />
            <ShieldAlert className="w-4 h-4 md:w-5 md:h-5 text-primary relative z-10 group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg md:text-2xl font-bold leading-none tracking-wider text-white group-hover:text-primary transition-colors duration-300 drop-shadow-[0_0_8px_rgba(245,158,11,0)] group-hover:drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]">
              R4X
            </span>
            <span className="font-heading text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase leading-none mt-0.5">
              Empire
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 relative z-10 p-1 rounded-full transition-all duration-500 bg-white/5 border border-white/5">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  'relative px-5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300',
                  isActive ? 'text-white' : 'text-muted-foreground hover:text-white'
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center z-10">
          <Link
            href="/recruitment"
            className="group flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-bold text-sm hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Apply Now
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden relative z-10 p-2 rounded-full bg-white/5 border border-white/10 text-white focus:outline-none hover:bg-white/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-5 w-5 text-primary" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden absolute top-[calc(100%+8px)] left-0 w-full bg-[#111111]/95 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-2 space-y-1">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.path}
                      className={cn(
                        'flex items-center justify-between p-3 rounded-xl text-base font-bold transition-all',
                        isActive 
                          ? 'bg-primary/10 text-primary border border-primary/20' 
                          : 'text-muted-foreground hover:bg-white/5 hover:text-white border border-transparent'
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                      {isActive && <ChevronRight className="w-5 h-5" />}
                    </Link>
                  </motion.div>
                );
              })}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-2 mt-1 border-t border-white/10"
              >
                <Link
                  href="/recruitment"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground p-3 rounded-xl font-bold text-base hover:bg-primary/90 transition-colors shadow-[0_0_15px_rgba(245,158,11,0.3)]"
                >
                  Apply Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
