/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PhoneCall, Layers, CheckSquare, Wrench, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      title: "مشاوره و تخمین هزینه",
      desc: "بررسی نقشه‌های اولیه معماری، تعیین دهانه‌ها و بارگذاری مرده/زنده جهت بهینه‌ترین پیشنهاد قیمت فنی.",
      icon: PhoneCall,
    },
    {
      num: "02",
      title: "طراحی و مدل‌سازی سه‌بعدی",
      desc: "طراحی مهندسی شاپ دراوینگ تکلا استراکچرز با جزئیات کامل پیچ‌ها، ورق‌های اتصال و بادبندها.",
      icon: Layers,
    },
    {
      num: "03",
      title: "تولید مکانیزه در کارخانه",
      desc: "برشکاری CNC، مونتاژ استاندارد ستون‌ها و جوشکاری مکانیزه در چهار سالن مجهز به جرثقیل‌های ۳۲ تن.",
      icon: CheckSquare,
    },
    {
      num: "04",
      title: "نصب و ریگلاژ کارگاهی",
      desc: "مونتاژ نهایی سازه فولادی در سایت پروژه بوسیله مجهزترین تیم‌های نصاب و تاور کرین‌های سنگین ریگلاژ.",
      icon: Wrench,
    },
    {
      num: "05",
      title: "پشتیبانی و تاییدیه بازرس",
      desc: "انجام کلیه تست‌های غیرمخرب جوشکاری (NDT) و ارائه گواهینامه ثبتی و دفترچه محاسباتی مورد تایید سازمان نظام مهندسی.",
      icon: HelpCircle,
    },
  ];

  return (
    <section id="process" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D9A441]/[0.01] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-right mb-20 max-w-2xl">
          <div className="flex items-center gap-3 mb-4 justify-start">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">WORKFLOW TIMELINE</span>
          </div>
          <h2 className="text-3xl md:text-4xl text-white font-black leading-tight tracking-tight mb-4 text-right">
            مراحل نوبت‌گذاری و <span className="text-[#D9A441] italic font-serif">مراحل اجرای پروژه</span>
          </h2>
          <p className="text-white/60 text-sm leading-relaxed border-r-2 border-[#D9A441] pr-6 text-right">
            از نخستین تماس تا تامین کامل گواهینامه پایان ساخت، فرایند کاری ما با برنامه‌ریزی کامپیوتری و بالاترین سرعت ممکن پیش می‌رود.
          </p>
        </div>

        {/* Horizontal Connector List layout for large, vertical grid layout for small */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
          
          {/* Connector line for desktop */}
          <div className="hidden lg:block absolute top-[50px] right-8 left-8 h-[2px] bg-white/5 z-0">
            <div className="absolute inset-0 bg-gradient-to-l from-[#D9A441] to-transparent w-[70%]" />
          </div>

          {steps.map((st, sIdx) => {
            const IconComponent = st.icon;

            return (
              <motion.div
                key={st.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: sIdx * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative bg-white/[0.03] border border-white/10 hover:border-[#D9A441]/50 p-6 rounded-sm shadow-xl transition-all duration-300 z-10 flex flex-col items-start text-right group"
              >
                {/* Flow Node Bubble */}
                <div className="flex items-center justify-between w-full mb-6">
                  <div className="w-12 h-12 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center text-[#D9A441] group-hover:text-[#F0C46A] group-hover:border-[#D9A441]/30 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-mono font-extrabold text-white/10 group-hover:text-[#D9A441]/20 transition-colors">
                    {st.num}
                  </span>
                </div>

                <h3 className="text-white text-base font-bold font-sans group-hover:text-[#D9A441] transition-colors mb-2">
                  {st.title}
                </h3>

                <p className="text-white/50 text-xs leading-relaxed font-sans">
                  {st.desc}
                </p>

                {/* Arrow indicator under card for mobile */}
                <div className="absolute bottom-4 left-6 hidden group-hover:block w-2 h-2 rounded-full bg-[#D9A441] animate-ping" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
