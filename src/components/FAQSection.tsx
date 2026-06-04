/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, Calendar, ShieldCheck, FileText, Settings } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
}

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const faqs: FAQItem[] = [
    {
      id: "faq-1",
      question: "زمان تقریبی تحویل یک پروژه سوله صنعتی استاندارد چقدر است؟",
      answer: "مراحل نوبت‌گذاری، طراحی محاسباتی و نقشه‌کشی شاپ دراگینگ فست‌تراک معمولاً زوایای کار را طی ۷ الی ۱۰ روز سازماندهی می‌کند. متعاقباً فرآیند نورد ورق کالیبر، تولید و جوشکاری تمام اتوماتیک زیرپودری در کارگاه حدود ۲۰ الی ۳۰ روز به طول می‌انجامد. نصب نهایی غلاف‌های فلزی در محل پروژه نیز ظرف مدت ۱۰ الی ۱۵ روز صورت گرفته و کل پروژه در بازه زمانی ۴۰ الی ۵۵ روز کاری با بالاترین بازدهی تحویل می‌گردد.",
      icon: Calendar,
      tag: "زمان‌بندی و تحویل",
    },
    {
      id: "faq-2",
      question: "شرایط و مدت زمان گارانتی سازه‌های مهندسی آیرونستک به چه شکل است؟",
      answer: "تمامی اسکلت‌های فلزی پیچ‌ومهره‌ای و سوله‌های تولید شده در خطوط آیرونستک دارای گارانتی طلایی تضمین صلبیت و پایداری ساختاری به مدت ۱۵ سال به صورت مکتوب و رسمی می‌باشند. این مسئولیت شامل انحرافات استاتیکی خارج از تلورانس مجاز آیین‌نامه، گسیختگی در جوش‌های نفوذی و نقص در مقاطع صلب باربر است. علاوه بر این، پوشش رنگ صنعتی شات‌بلاست پیشرفته تا ۵ سال تحت بیمه تضمین زنگ‌زدگی قرار می‌گیرد.",
      icon: ShieldCheck,
      tag: "تضمین و گارانتی",
    },
    {
      id: "faq-3",
      question: "آیا نتایج آزمایش‌های غیرمخرب جوش (NDT) به کارفرمایان ارائه می‌شود؟",
      answer: "بله، به موازات بارگیری و خروج هر بخش از قطعه کار از خط مونتاژ، کتابچه جامع گزارشات کنترل کیفی (QC Book) حاوی مستندات تست ذرات مغناطیسی (MT)، تست مایعات نافذ (PT)، بازرسی فراموج التراسونیک (UT) و بازرسی چشمی (VT) صادر شده و نسخه‌های فیزیکی و دیجیتال تایید شده توسط مهندسین مستقل بازرس بین‌المللی سطح ۲ و ۳ به کارفرما تسلیم می‌گردند.",
      icon: FileText,
      tag: "کنترل کیفیت دیجیتال",
    },
    {
      id: "faq-4",
      question: "مکانیسم خرید فولاد کارخانه و بهینه‌سازی محاسباتی تناژ به چه صورت است؟",
      answer: "پایگاه مهندسی آیرونستک مجهز به خط محاسبات نوین ارزش ابعادی است که با بازتوزیع عادلانه تنش‌ها، تا ۳۰٪ کاهش وزن اضافی را بدون خروج از استانداردهای ایمنی به همراه می‌آورد. همچنین ورق‌های مصرفی ST37-2 و ST52-3 به‌طور مستقیم و بدون واسطه از ذوب آهن اصفهان و اکسین اهواز با ارائه شناسنامه ذوب رسمی کارخانه (Mill Test Certificate) تهیه شده تا اصالت متریال تضمین گردد.",
      icon: Settings,
      tag: "فرآیند متالورژی",
    },
  ];

  return (
    <section id="faq" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden border-t border-white/5 font-sans">
      {/* Background Ambience Top Left */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D9A441]/[0.01] rounded-full blur-[120px] pointer-events-none" />
      {/* Background Ambience Bottom Right */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D9A441]/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">CLIENT INQUIRIES</span>
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
          </div>
          <h2 className="text-2xl md:text-4xl text-white font-black leading-tight mb-4 text-center">
            سوالات متداول <span className="text-[#D9A441] italic font-serif">کارفرمایان صنعتی</span>
          </h2>
          <p className="text-white/60 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed text-center">
            پاسخ به کلیدی‌ترین پرسش‌های حقوقی و فنی در خصوص شیوه‌های سفارش‌دهی، فازهای گارانتی پانزده ساله و فرآیندهای لجستیک کارخانه آیرونستک.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const Icon = faq.icon;
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`border transition-all duration-300 rounded-sm overflow-hidden ${
                  isOpen
                    ? "bg-white/[0.04] border-[#D9A441]/30 shadow-lg shadow-[#D9A441]/5"
                    : "bg-white/[0.01] border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                }`}
              >
                {/* Header Toggle Box */}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-right py-5 px-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-4 justify-start text-right">
                    <div className={`p-2 rounded-sm border transition-colors ${
                      isOpen 
                        ? "bg-[#D9A441]/10 border-[#D9A441]/30 text-[#D9A441]" 
                        : "bg-white/5 border-white/5 text-white/50"
                    }`}>
                      <Icon className="w-5 h-5 flex-shrink-0" />
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[10px] font-mono font-bold text-[#D9A441]/80 uppercase tracking-widest mb-1">
                        {faq.tag}
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-white leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <div className={`transition-transform duration-300 p-1.5 rounded-full ${
                    isOpen ? "rotate-180 bg-[#D9A441]/10 text-[#D9A441]" : "text-white/30 bg-white/5"
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Body Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5 text-xs md:text-sm text-white/70 leading-relaxed font-sans mr-15">
                        <div className="bg-[#D9A441]/[0.02] border-r-2 border-[#D9A441] pr-4 py-2">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
