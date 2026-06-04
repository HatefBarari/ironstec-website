/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Phone, CheckCircle, Flame, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CTASection() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setPhoneNumber("");
    }, 4000);
  };

  return (
    <section id="contact" dir="rtl" className="relative py-28 overflow-hidden font-sans">
      
      {/* Background Welder Sparks Photo with deep dark overlays */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/85 to-neutral-950/95 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] z-10" />
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80"
          alt="صنعتی و خط تولید شاسی"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-[10000ms] ease-out brightness-40 pointer-events-none"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Right text prompt */}
          <div className="lg:col-span-7 text-right">
            <div className="flex items-center gap-3 mb-6 justify-start">
              <div className="w-12 h-[1px] bg-[#D9A441]"></div>
              <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">READY TO COMMENCE?</span>
            </div>

            <h2 className="text-3xl md:text-5xl text-white font-black leading-tight tracking-tight mb-6 text-right">
              برای ساخت و اجرای پروژه صنعتی <br />
              <span className="text-[#D9A441] italic font-serif">خود آماده هستید؟</span>
            </h2>

            <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-xl border-r-2 border-[#D9A441] pr-6">
              همین امروز با مجرب‌ترین مهندسان و مشاوران محاسبات سازه ما هم‌کلام شوید. ما با بهینه‌سازی تناژ و وزن کل سازه فلزی، سرمایه شما را تا سقف ۳۰ درصد در خرید و تولید پس‌انداز می‌کنیم.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-start items-start sm:items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-[#D9A441] shadow-md">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-white/40 text-[10px] font-sans">تماس اضطراری کارگاه</span>
                  <span className="text-white text-base font-mono font-bold tracking-wide">۰۲۱-۸۸۸۸۴۴۴۴</span>
                </div>
              </div>

              <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

              <div className="flex flex-col text-right">
                <span className="text-white/60 text-xs font-bold mb-1">مکاتبات مستقیم پروژه‌ها:</span>
                <span className="text-[#D9A441] text-xs font-mono">projects@ironstec.industrial</span>
              </div>
            </div>
          </div>

          {/* Left Glass Panel Lead form */}
          <div className="lg:col-span-5 w-full">
            <div className="p-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-sm shadow-2xl relative overflow-hidden text-right">
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D9A441]/[0.03] rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-white text-lg font-bold font-sans mb-1">
                مشاوره فنی رایگان را شروع کنید
              </h3>
              <p className="text-white/40 text-xs font-sans leading-relaxed mb-6">
                شماره تماس خود را بنویسید تا بخش فنی و برآورد هزینه کارخانه ما در کمتر از ۱ ساعت با شما تماس بگیرند:
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    placeholder="09123456789"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 focus:border-[#D9A441] text-white font-mono rounded-sm px-4 py-3.5 text-sm outline-none transition-all placeholder:text-white/20 pl-11 text-left"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                    <Phone className="w-4 h-4" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#D9A441] hover:bg-[#F0C46A] text-black font-extrabold text-xs tracking-wide rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ثبت و درخواست تماس تلفنی</span>
                </button>
              </form>

              {/* Animate success alert banner */}
              <AnimatePresence>
                {showSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-3 bg-[#D9A441]/10 border border-[#D9A441]/20 rounded-sm flex items-center gap-2 justify-start text-xs text-[#D9A441] shadow-md font-sans"
                  >
                    <CheckCircle className="w-4 h-4 text-[#D9A441] flex-shrink-0" />
                    <span>شماره شما با موفقیت ثبت شد. دایره برآورد قیمت به زودی با شما تماس می‌گیرد.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
