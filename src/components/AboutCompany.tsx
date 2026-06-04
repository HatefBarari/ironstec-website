/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { Check, ShieldAlert, BadgeCheck } from "lucide-react";
import { motion, useInView } from "motion/react";

export default function AboutCompany() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.3 });

  // Custom count up Hook / Effect within component
  const [years, setYears] = useState(0);
  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [precision, setPrecision] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    // Years
    const yearsInterval = setInterval(() => {
      setYears((prev) => {
        if (prev >= 15) {
          clearInterval(yearsInterval);
          return 15;
        }
        return prev + 1;
      });
    }, 60);

    // Projects (count to 500)
    const projectsInterval = setInterval(() => {
      setProjects((prev) => {
        if (prev >= 500) {
          clearInterval(projectsInterval);
          return 500;
        }
        return prev + 10;
      });
    }, 30);

    // Clients (count to 100)
    const clientsInterval = setInterval(() => {
      setClients((prev) => {
        if (prev >= 130) {
          clearInterval(clientsInterval);
          return 130;
        }
        return prev + 4;
      });
    }, 40);

    // Precision/Support rating (99%)
    const precisionInterval = setInterval(() => {
      setPrecision((prev) => {
        if (prev >= 99) {
          clearInterval(precisionInterval);
          return 99;
        }
        return prev + 3;
      });
    }, 50);

    return () => {
      clearInterval(yearsInterval);
      clearInterval(projectsInterval);
      clearInterval(clientsInterval);
      clearInterval(precisionInterval);
    };
  }, [isInView]);

  return (
    <section id="about" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/[0.01] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Cinematic Construction Image & Badges */}
        <div className="lg:col-span-6 relative order-2 lg:order-1">
          <div className="relative rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80"
              alt="مهندسی سازه‌های سنگین فلزی"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] md:aspect-[16/10] object-cover scale-100 hover:scale-105 transition-transform duration-700"
            />

            {/* Glowing info widget inside image */}
            <div className="absolute bottom-6 right-6 left-6 z-20 bg-neutral-900/90 backdrop-blur-md border border-amber-500/30 p-4 rounded-xl flex items-center justify-between text-right">
              <div>
                <span className="text-amber-500 text-[10px] font-mono leading-none block mb-1">QUALITY STANDARD ASSURANCE</span>
                <span className="text-white text-sm font-bold font-sans">تطابق کامل ساخت با استانداردهای DIN و AISC</span>
              </div>
              <div className="p-2.5 bg-amber-500/10 rounded-lg text-amber-500 border border-amber-500/20">
                <BadgeCheck className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Abstract industrial wire frame decor background overlay */}
          <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-amber-500/15 rounded-tr-3xl -z-10 pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-neutral-800/65 rounded-bl-3xl -z-10 pointer-events-none" />
        </div>

        {/* Right Side: Persian Narrative & Stats Counters */}
        <div ref={containerRef} className="lg:col-span-6 order-1 lg:order-2 text-right">
          <div className="flex items-center gap-3 mb-4 justify-start">
            <div className="w-12 h-[1px] bg-[#D9A441]"></div>
            <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">ABOUT CO.</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl text-white font-black leading-tight mb-6">
            پیشگام در ساخت <br />
            <span className="text-[#D9A441] italic">سازه‌ فلزی مدرن و مهندسی معکوس</span>
          </h2>

          <p className="text-white/80 text-sm leading-relaxed mb-6 border-r-2 border-[#D9A441] pr-6">
            آیرونستک به عنوان یکی از بزرگترین تشکل‌های صنعتی کشور، با بهره‌گیری از فناوری خط تولید هوشمند روباتیک و کادر فنی باتجربه، پاسخگوی نیاز مبرم مگا‌پروژه‌های عمرانی، مجتمع‌های پتروشیمی و کارخانجات صنعتی کشور است. 
          </p>

          <p className="text-white/40 text-xs leading-relaxed mb-10 pr-6">
            ما با داشتن انبارهای تخصصی انباشت فولاد آلیاژی و تجهیزات ترابری سنگین اختصاصی، سرعت بی‌رقیب همراه با صیانت مطلق از مشخصات المان‌های پیچیده محاسباتی را به مشتریان ارائه می‌کنیم.
          </p>

          {/* Stats grid triggered by scroll */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className="p-5 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-sm flex flex-col justify-center text-right hover:border-[#D9A441]/50 transition-all duration-300">
              <span className="text-[#D9A441] font-black text-3xl md:text-4xl font-mono leading-none mb-2">
                +{years}
              </span>
              <span className="text-white text-xs font-bold mb-1">سال سابقه درخشان</span>
              <span className="text-white/40 text-[10px]">تولید بر پایه استانداردهای علمی</span>
            </div>

            <div className="p-5 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-sm flex flex-col justify-center text-right hover:border-[#D9A441]/50 transition-all duration-300">
              <span className="text-[#D9A441] font-black text-3xl md:text-4xl font-mono leading-none mb-2">
                +{projects}
              </span>
              <span className="text-white text-xs font-bold mb-1">پروژه تحویل‌شده</span>
              <span className="text-white/40 text-[10px]">در حوزه نفت، گاز و صنعت سنگین</span>
            </div>

            <div className="p-5 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-sm flex flex-col justify-center text-right hover:border-[#D9A441]/50 transition-all duration-300">
              <span className="text-[#D9A441] font-black text-3xl md:text-4xl font-mono leading-none mb-2">
                +{clients}
              </span>
              <span className="text-white text-xs font-bold mb-1">واحد کارگاهی فعال</span>
              <span className="text-white/40 text-[10px]">همکاری با برترین ارگان‌های مهندسی</span>
            </div>

            <div className="p-5 bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-sm flex flex-col justify-center text-right hover:border-[#D9A441]/50 transition-all duration-300">
              <span className="text-[#D9A441] font-black text-3xl md:text-4xl font-mono leading-none mb-2">
                %{precision}
              </span>
              <span className="text-white text-xs font-bold mb-1">پشتیبانی و رضایت فنی</span>
              <span className="text-white/40 text-[10px]">تضمین بالاترین استانداردهای ایمنی</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
