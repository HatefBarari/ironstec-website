/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone, ShieldCheck, Cpu } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "صفحه اصلی", href: "#" },
    { title: "محصولات", href: "#products" },
    { title: "خدمات", href: "#services" },
    { title: "پروژه‌ها", href: "#projects" },
    { title: "درباره ما", href: "#about" },
    { title: "تماس با ما", href: "#contact" },
  ];

  return (
    <>
      <header
        id="app-header"
        dir="rtl"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 font-sans ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-4 shadow-xl shadow-black/30"
            : "bg-black/30 backdrop-blur-sm border-b border-white/5 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Right: Premium Industrial Logo in Persian/English */}
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#D9A441] to-[#F0C46A] rounded-lg blur-sm opacity-60 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative bg-[#050505] border border-white/10 p-2 rounded-lg flex items-center justify-center">
                <Cpu className="w-6 h-6 text-[#D9A441]" />
              </div>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white font-black text-2xl tracking-tighter leading-none uppercase">
                IRONSTEC
              </span>
              <span className="text-[#D9A441] text-[10px] uppercase tracking-[0.3em] mt-1 font-sans font-bold">
                آیـرونــسـتـک
              </span>
            </div>
          </div>

          {/* Center: Interactive Nav Items */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                className="relative text-neutral-300 hover:text-[#D9A441] transition-all duration-300 py-1.5 hover:underline hover:underline-offset-8 hover:decoration-[#D9A441]"
              >
                {link.title}
              </a>
            ))}
          </nav>

          {/* Left: Interactive Advisor Call to action button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              className="relative overflow-hidden group px-6 py-2.5 rounded-sm bg-gradient-to-r from-[#D9A441] to-[#F0C46A] text-black font-bold font-sans text-xs tracking-wide transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(217,164,65,0.3)] hover:shadow-[0_0_30px_rgba(217,164,65,0.5)]"
            >
              <div className="absolute -inset-y-0 -left-12 w-8 bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shine" />
              <Phone className="w-3.5 h-3.5" />
              <span>درخواست مشاوره فنی</span>
            </a>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-sm bg-[#050505] border border-white/10 text-white hover:text-[#D9A441] hover:border-[#D9A441]/55 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Scroll Progress Processing Line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#D9A441] origin-right z-50 shadow-[0_1px_10px_rgba(217,164,67,0.4)]"
          style={{ scaleX }}
        />
      </header>

      {/* Mobile Right-to-Left Sliding Sidedrawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-50 backdrop-blur-sm"
            />

            {/* Slide menu */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              dir="rtl"
              className="fixed top-0 bottom-0 right-0 w-[280px] max-w-full bg-[#050505] border-l border-white/10 z-50 p-6 flex flex-col justify-between font-sans shadow-2xl"
            >
              <div>
                {/* Drawer Title & Close button */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-5 h-5 text-[#D9A441]" />
                    <span className="text-white font-extrabold text-sm uppercase">
                      IRONSTEC
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-sm bg-black border border-white/10 text-neutral-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Main slide-in links */}
                <div className="flex flex-col gap-5">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      key={link.title}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-neutral-300 hover:text-white hover:translate-x-[-4px] transition-all text-sm font-medium block pr-2 border-r-2 border-transparent hover:border-[#D9A441]"
                    >
                      {link.title}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Call to action footer details inside sidebar */}
              <div className="pt-6 border-t border-white/10">
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center group py-3 rounded-sm bg-gradient-to-r from-[#D9A441] to-[#F0C46A] text-black font-extrabold text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>مشاوره و طراحی رایگان</span>
                </a>
                <div className="mt-4 text-center">
                  <span className="text-[10px] text-neutral-500 font-mono tracking-widest">
                    SYSTEMS & INDUSTRIAL STRUCTURES
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
