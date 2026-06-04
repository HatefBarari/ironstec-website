/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2, HardHat, Hammer, ShieldCheck, Zap, Compass } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const points = [
    {
      id: "w-1",
      number: "۰۱",
      title: "مهندسی و طراحی دقیق سازه",
      desc: "شبیه‌سازی کامل تنش، لرزه‌خیزی و کشش باد در نرم‌افزارهای یکپارچه SAP2000 و Tekla Structures قبل از ممیزی نهایی ساخت.",
      icon: Compass,
    },
    {
      id: "w-2",
      number: "۰۲",
      title: "تجهیزات و خط تولید مدرن",
      desc: "بهره‌گیری از ژنراتورهای جوش اتومات چندکاره مجهز به درایوهای هوشمند CNC، اره‌های نواری سنگین برش زاویه و پلاسما زیرآب.",
      icon: Hammer,
    },
    {
      id: "w-3",
      number: "۰۳",
      title: "تیم مهندسی و جوشکاران متخصص",
      desc: "استخدام همکاران دارای تاییدیه صلاحیت فنی و گواهینامه‌های استاندارد تخصصی 6G از مراجع معتبر بازرسی جوش داخلی و بین‌المللی.",
      icon: HardHat,
    },
    {
      id: "w-4",
      number: "۰۴",
      title: "اجرای سریع و توالی کار بدون تاخیر",
      desc: "برنامه‌ریزی دقیق مدیریت کارگاهی به منظور انبارش هوشمند فولاد ستونها و ارسال مرحله‌ای مهارها هم‌زمان با فونداسیون در محل پروژه.",
      icon: Zap,
    },
    {
      id: "w-5",
      number: "۰۵",
      title: "کنترل کیفیت صددرصدی NDT",
      desc: "ممیزی دقیق تک‌تک خطوط جوش متصل به المان کششی از طریق بازرسی چشمی (VT)، ذرات مایع نافذ (PT)، تست مغناطیسی (MT) و فراموج آلتراسونیک.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="why-choose-us" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D9A441]/[0.01] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">WHY CHOOSE US</span>
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
          </div>
          <h2 className="text-3xl md:text-5xl text-white font-black leading-tight mb-4 text-center">
            معیارهای برتری <span className="text-[#D9A441] italic font-serif">شرکت صنعتی آیرونستک</span>
          </h2>
          <p className="text-white/60 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed text-center">
            برتری در صنعت متال تریدینگ و ساخت مبردها تنها با تلفیق دقیق مهندسی محاسبات، متریال غنی شده الاستیک و کار تیم‌های اجرایی ذی‌صلاح حاصل می‌شود.
          </p>
        </div>

        {/* Industrial Timeline Style Layout with Animated Connectors */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical central tube line / conduit */}
          <div className="absolute top-8 bottom-8 right-6 md:right-1/2 md:translate-x-[1px] w-[2px] bg-white/5 border-l border-white/10 z-0">
            {/* Pulsing pipeline glow progress bar */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute top-0 left-[-1px] right-[-1px] bg-gradient-to-b from-[#D9A441] via-[#F0C46A] to-transparent w-[2px]"
            />
          </div>

          {/* Cards along the pipeline */}
          <div className="space-y-12">
            {points.map((pt, index) => {
              const IconComponent = pt.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={pt.id}
                  className={`flex flex-col md:flex-row relative items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Central Node Dot Indicator */}
                  <div className="absolute right-[14px] md:right-1/2 md:-translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 }}
                      className="w-8 h-8 rounded-full bg-[#050505] border-2 border-[#D9A441] flex items-center justify-center shadow-lg shadow-[#D9A441]/30"
                    >
                      <span className="text-[10px] font-mono text-[#D9A441] font-bold">{pt.number}</span>
                    </motion.div>
                  </div>

                  {/* Empty space counterpart on desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Grid Box Card Content */}
                  <motion.div
                    initial={{ x: isEven ? -50 : 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, type: "spring" }}
                    className="w-full md:w-1/2 pr-12 md:pr-8 md:pl-8 text-right"
                  >
                    <div className="p-6 bg-white/[0.03] border border-white/10 hover:border-[#D9A441]/50 rounded-sm shadow-xl hover:shadow-2xl transition-all duration-300 group text-right">
                      <div className="flex items-center gap-3 justify-start mb-3">
                        <div className="p-2 rounded-sm bg-white/5 text-[#D9A441] border border-white/10 group-hover:bg-[#D9A441]/10 transition-colors">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h3 className="text-white text-base font-bold font-sans group-hover:text-[#D9A441] transition-colors">
                          {pt.title}
                        </h3>
                      </div>
                      <p className="text-white/50 text-xs leading-relaxed font-sans pr-1">
                        {pt.desc}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
