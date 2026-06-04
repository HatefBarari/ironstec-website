/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowDownLeft, Sparkles, MoveLeft } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      id="hero"
      dir="rtl"
      className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex items-center justify-center pt-24 pb-12 font-sans"
    >
      {/* 1. Underlying Realistic Industrial Factory image representing steel columns */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div className="absolute inset-0 bg-neutral-950/80 md:bg-neutral-950/55 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-neutral-950/85 z-20" />
        <img
          src="/src/assets/images/hero_factory_bg_1780574153177.jpg"
          alt="کارخانه ساخت سازه‌های فلزی"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 animate-subtle-drift opacity-65 brightness-[0.6]"
        />
        {/* Realistic active electric welding flash glow at the back of the bay */}
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-[#D9A441]/[0.18] rounded-full blur-[120px] mix-blend-color-dodge animate-welding-glow-burst z-30 flex-shrink-0" />
      </div>

      {/* 3. Deep Volumetric gold overlays */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] bg-[#D9A441]/[0.04] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[250px] h-[250px] bg-[#D9A441]/[0.02] rounded-full blur-[100px] pointer-events-none" />

      {/* 4. Hero Content Grid container */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-30 text-right">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl flex flex-col items-start text-right"
        >
          {/* High Density DecorLine + Subheader Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-[1px] bg-[#D9A441]" />
            <span className="text-[#D9A441] text-xs font-bold uppercase tracking-widest font-sans">
              پیشرو در مهندسی صنعتی
            </span>
          </motion.div>

          {/* Persian Large Bold Header */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.1] mb-6 tracking-tight text-white font-sans text-right"
          >
            تولید کننده <span className="text-[#D9A441] italic">سازه‌های فلزی</span> <br />
            و تجهیزات مدرن صنعتی
          </motion.h1>

          {/* Persian Subheading description with gold border right */}
          <motion.p
            variants={itemVariants}
            className="text-white/60 text-base md:text-lg leading-relaxed mb-10 max-w-xl font-sans text-right border-r-2 border-[#D9A441] pr-6"
          >
            طراحی مهندسی، مدلسازی فونداسیون شاپ و ساخت تمام مکانیزه انواع سوله‌ صنعتی، مجهزترین شبکه‌های جرثقیل سقفی حمل مواد و خرپاهای فضایی تحت کنترل کیفی مستمر.
          </motion.p>

          {/* Call to action buttons with stagger motion */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            {/* Primary button */}
            <a
              href="#projects"
              className="px-10 py-4 border border-[#D9A441] text-sm font-bold text-[#D9A441] hover:bg-[#D9A441] hover:text-black transition-all duration-300 rounded-sm text-center flex items-center justify-center gap-2"
            >
              <span>مشاهده پروژه‌های اخیر</span>
              <MoveLeft className="w-4 h-4" />
            </a>

            {/* Secondary button */}
            <a
              href="#about"
              className="bg-white/5 hover:bg-white/10 px-10 py-4 text-sm font-bold backdrop-blur-md transition-all rounded-sm text-center flex items-center justify-center gap-2 text-white border border-white/5"
            >
              <ArrowDownLeft className="w-4 h-4 text-[#D9A441]" />
              <span>درباره کارخانه ما</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floor reflection gradient overlay */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />

      {/* Drifting style for deep background parallax emulation */}
      <style>{`
        @keyframes subtle-drift {
          0% { transform: scale(1.05) translate(0px, 0px); }
          50% { transform: scale(1.08) translate(-6px, 4px); }
          100% { transform: scale(1.05) translate(0px, 0px); }
        }
        .animate-subtle-drift {
          animation: subtle-drift 24s ease-out infinite;
        }
        @keyframes welding-glow-burst {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          45% { opacity: 0.15; transform: scale(1.05); }
          48% { opacity: 0.75; transform: scale(1.25); filter: blur(140px); }
          50% { opacity: 0.2; transform: scale(1.1); }
          52% { opacity: 0.9; transform: scale(1.35); filter: blur(110px); }
          55% { opacity: 0.15; transform: scale(1.02); }
          57% { opacity: 0.65; transform: scale(1.2); filter: blur(130px); }
          60% { opacity: 0.08; transform: scale(1); }
        }
        .animate-welding-glow-burst {
          animation: welding-glow-burst 14s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
