/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export default function Services() {
  const services = [
    {
      id: "srv-1",
      title: "سوله و تیرورق صنعتی",
      desc: "طراحی و تولید انواع سوله‌های شیب‌دار، قوسی، چنددهانه و بهینه‌سازی شده در کارخانه با مدرن‌ترین خطوط تیرورق ترانس اتوماتیک.",
      image: "/src/assets/images/industrial_warehouse_1780573356096.jpg",
      details: ["جوشکاری دوطرفه اتوماتیک زیرپودری", "طراحی اقتصادی بر اساس آیین‌نامه‌های جدید", "سوله‌های مجهز به بچینگ و فونداسیون"],
    },
    {
      id: "srv-2",
      title: "جرثقیل‌های سقفی سنگین",
      desc: "مهندسی، ساخت و نصب جرثقیل‌های سقفی تک‌پل، دوپل، دروازه‌ای، نیمه‌دروازه‌ای و بازویی صنعتی با ظرفیت‌های متنوع تا ۱۰۰ تن.",
      image: "/src/assets/images/overhead_crane_1780573372516.jpg",
      details: ["سیستم کنترل درایو و سرعت هوشمند", "کلگی و آسا با الکتروموتورهای اورجینال", "کلاس کاری بالا مناسب ذوب آهن و صنایع ریخته‌گری"],
    },
    {
      id: "srv-3",
      title: "سازه‌های فلزی سنگین و پیچ‌ومهره‌ای",
      desc: "شامل اسکلت‌های ساختمانی بلندمرتبه، سازه‌های پیچیده لوله‌ای (Space Frame) و کلاف‌های نگهدارنده تجهیزات صنایع نفت، گاز و پتروشیمی.",
      image: "/src/assets/images/heavy_steel_structure_1780573388840.jpg",
      details: ["برش بر مبنای نرم‌افزارهای یکپارچه CNC", "مونتاژ فیکسچری بر اساس شابلون‌های استاندارد", "اعمال سه لایه رنگ محافظتی تخصصی"],
    },
    {
      id: "srv-4",
      title: "ورق، پروفیل و صنایع ماشین‌کاری",
      desc: "برشکاری تخصصی، نورد ورق‌های ضخیم، فرزکاری دروازه‌ای قطعات سنگین، سوراخکاری اتوماتیک خطوط و فرم‌دهی ورق‌های ساختمانی.",
      image: "/src/assets/images/steel_profiles_1780573403885.jpg",
      details: ["تامین مستقیم انواع ورق‌های آلیاژی ST52", "نورد قطاعی و تولید لوله‌های جدار ضخیم", "فرم‌دهی ورق‌های شیروانی و ذوزنقه کناف"],
    },
  ];

  return (
    <section id="services" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D9A441]/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D9A441]/[0.01] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-right mb-16 max-w-2xl">
          <div className="flex items-center gap-3 mb-4 justify-start">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl md:text-4xl text-white font-black leading-tight tracking-tight mb-4">
            خدمات تخصصی و <span className="text-[#D9A441] italic font-serif">مهندسی سازه</span>
          </h2>
          <p className="text-white/60 text-sm leading-relaxed border-r-2 border-[#D9A441] pr-6">
            کارخانه آیرونستک مجهز به پیشرفته‌ترین ماشین‌آلات اتوماتیک سنگین ساخت اسکلت فلزی و تجهیزات جابجایی مکانیزه با بالاترین بهره‌وری است.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((srv, idx) => {
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                className="group relative bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-sm overflow-hidden shadow-2xl hover:border-[#D9A441]/50 transition-all duration-500 flex flex-col md:flex-row h-full"
              >
                {/* Image side with glow overlay */}
                <div className="md:w-5/12 relative aspect-video md:aspect-auto overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-[#050505]/95 via-[#050505]/20 to-transparent z-10" />
                  <img
                    src={srv.image}
                    alt={srv.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-[#050505]/80 backdrop-blur-sm border border-white/10 text-[#D9A441] text-[10px] font-mono font-bold px-2.5 py-1 rounded-sm">
                    0{idx + 1}
                  </div>
                </div>

                {/* Content side */}
                <div className="md:w-7/12 p-6 md:p-8 flex flex-col justify-between text-right">
                  <div>
                    <h3 className="text-white text-xl font-bold font-sans group-hover:text-[#D9A441] transition-colors mb-3">
                      {srv.title}
                    </h3>
                    
                    <p className="text-white/50 text-xs leading-relaxed font-sans mb-6">
                      {srv.desc}
                    </p>

                    {/* Check list */}
                    <div className="space-y-2 mb-6 text-right">
                      {srv.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 justify-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D9A441]/60 flex-shrink-0" />
                          <span className="text-[11px] text-white/70 font-sans leading-none">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tiny action */}
                  <div className="flex items-center gap-1.5 text-[#D9A441] group-hover:text-[#F0C46A] text-xs font-bold font-sans mt-auto border-t border-white/5 pt-4 cursor-pointer">
                    <span>جزئیات فنی و سفارش ساخت</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
