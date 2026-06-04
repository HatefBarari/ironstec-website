/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  const reviews = [
    {
      id: "t-1",
      name: "مهندس علیرضا رضایی",
      position: "مدیر پروژه‌های عمرانی سنگین",
      company: "شرکت فولاد هرمزگان",
      text: "سخت‌گیری کم‌نظیر تیم مهندسی آیرونستک در بازرسی جوش‌های ستون‌های مگا-سوله ریخته‌گری، خیال کل کارفرما را از بابت زلزله‌های شدید بندری راحت کرده است. تحویل چند هفته هم زودتر از موعد به نتیجه رسید.",
      rating: 5,
    },
    {
      id: "t-2",
      name: "دکتر حمید عباسی",
      position: "رئیس تدارکات کالا و سازه",
      company: "پتروشیمی جم، بندر عسلویه",
      text: "ساخت پایپ‌رک‌های چندطبقه فلزی سنگین گالوانیزه زیر اتمسفر فوق العاده خورنده مرطوب نیاز به تکنولوژی سندبلاست Sa3 داشت که کارخانه آیرونستک با مجهزترین سالن‌های رنگ صنعتی خود به نحو احسن انجام داد.",
      rating: 5,
    },
    {
      id: "t-3",
      name: "مهندس سهراب ملکی",
      position: "سرپرست طراحی تجهیزات جابجایی",
      company: "مجتمع صنعتی سایپا",
      text: "کیفیت کلگی‌ها و چرخ‌های فولادی آبدیده جرثقیل‌های سقفی تک‌پل ارائه شده توسط آیرونستک، کلاس کاری بسیار فوق العاده‌ای دارند و در کارهای سنگین سه شیفت خط مونتاژ بدون کوچکترین لرزش کار می‌کنند.",
      rating: 5,
    },
    {
      id: "t-4",
      name: "مهندس مریم نظری",
      position: "مشاور ارشد نقشه و شاپ دراوینگ",
      company: "هلدینگ بزرگ راه و ساختمان سپهر",
      text: "سازوکار هماهنگی نقشه شاپ دراوینگ در نرم‌افزار تکلا با خطوط برش CNC آنها کاملاً به سرعت کار کمک کرد. به سختی می‌توان خطا یا ناهمخوانی حتی در حد یک میلی‌متر در سوراخکاری ورقهای اتصال پیدا کرد.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-[#D9A441]/[0.01] rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center gap-3 mb-4 justify-center">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">CLIENT REVIEWS</span>
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
          </div>
          <h2 className="text-3xl md:text-4xl text-white font-black leading-tight mb-2 text-center">
            دیدگاه همکاران و <span className="text-[#D9A441] italic font-serif">کارفرمایان صنعتی</span>
          </h2>
          <p className="text-white/60 text-xs md:text-sm max-w-xl mx-auto text-center leading-relaxed">
            اعتماد برندهای بزرگ تولیدی و ساختمانی کشور، بزرگ‌ترین گواه بر دقت مهندسی و تعهد اجرایی تیم فنی آیرونستک است.
          </p>
        </div>

        {/* Testimonials Auto-scroll Horizontal Row */}
        <div className="relative py-4 overflow-hidden mask-gradient-horizontal select-none">
          
          {/* Scrolling Container */}
          <div className="flex gap-6 w-max animate-marquee text-right hover:[animation-play-state:paused]">
            
            {/* Render reviews double times for seamless loop */}
            {[...reviews, ...reviews].map((review, rIdx) => (
              <div
                key={`${review.id}-${rIdx}`}
                className="w-[320px] md:w-[420px] bg-white/[0.03] border border-white/10 rounded-sm p-6 md:p-8 flex flex-col justify-between shadow-xl backdrop-blur-md relative overflow-hidden group flex-shrink-0 text-right"
              >
                {/* Glowing light overlay */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#D9A441]/10 to-transparent pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#D9A441] fill-[#D9A441]" />
                      ))}
                    </div>
                    <Quote className="w-8 h-8 text-white/10" />
                  </div>

                  <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-6 font-sans">
                    «{review.text}»
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-white/10 pt-4 mt-auto text-right">
                  <div className="w-10 h-10 rounded-sm bg-white/5 border border-white/10 flex items-center justify-center font-bold text-[#D9A441] text-xs font-mono">
                    {review.name.slice(5, 7)}
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-white text-xs font-bold font-sans">
                      {review.name}
                    </span>
                    <span className="text-white/40 text-[10px] font-sans">
                      {review.position} | <span className="text-[#D9A441]">{review.company}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Styled inline custom style representing marquee to guarantee perfect smooth scroll support of loop */}
      <style>{`
        .animate-marquee {
          display: flex;
          animation: marquee 35s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(50%);
          }
        }
        .mask-gradient-horizontal {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>

    </section>
  );
}
