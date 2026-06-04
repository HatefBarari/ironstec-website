/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cpu, Mail, Phone, MapPin, Globe, Shield, Linkedin, Youtube, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer dir="rtl" className="bg-[#050505] border-t border-white/10 pt-20 pb-8 font-sans text-right relative overflow-hidden">
      
      {/* Aesthetic ambient lighting panel */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-[#D9A441]/[0.015] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Intro Column (4 cols) */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 mb-6 justify-start">
            <div className="p-2 bg-white/5 border border-white/10 rounded-sm text-[#D9A441]">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="flex flex-col text-right">
              <span className="text-white font-extrabold text-base tracking-wider leading-none uppercase">
                IRONSTEC
              </span>
              <span className="text-white/40 text-[9px] font-mono tracking-widest mt-0.5">
                INDUSTRIAL SOLUTIONS
              </span>
            </div>
          </div>
          <p className="text-white/60 text-xs leading-relaxed mb-6">
            آیرونستک تجسم برتری در طراحی، ساخت و سرپا نمودن سنگین‌ترین سازه‌های پیچ‌ومهره‌ای و سوله‌های صنعتی با خطوط تولید مجهز به سیستم‌های روباتیک اتوماتیک است.
          </p>

          <div className="flex items-center gap-3 justify-start">
            <a href="#" className="p-2 rounded-sm bg-white/5 border border-white/10 text-white/50 hover:text-[#D9A441] hover:border-[#D9A441]/30 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-sm bg-white/5 border border-white/10 text-white/50 hover:text-[#D9A441] hover:border-[#D9A441]/30 transition-all">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-sm bg-white/5 border border-white/10 text-white/50 hover:text-[#D9A441] hover:border-[#D9A441]/30 transition-all">
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links (2 cols) */}
        <div className="lg:col-span-2">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-6 border-r-2 border-[#D9A441] pr-2 leading-none">
            لینک‌های سریع
          </h4>
          <ul className="space-y-3.5 text-xs text-white/60 font-sans">
            <li>
              <a href="#" className="hover:text-[#D9A441] transition-colors">صفحه اصلی</a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#D9A441] transition-colors">درباره آیرونستک</a>
            </li>
            <li>
              <a href="#projects" className="hover:text-[#D9A441] transition-colors">پروژه‌های شاخص</a>
            </li>
            <li>
              <a href="#process" className="hover:text-[#D9A441] transition-colors">روش‌های تولید</a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-[#D9A441] transition-colors">نظرات همکاران</a>
            </li>
          </ul>
        </div>

        {/* Services Column (3 cols) */}
        <div className="lg:col-span-3">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-6 border-r-2 border-[#D9A441] pr-2 leading-none">
            خدمات کارخانه
          </h4>
          <ul className="space-y-3.5 text-xs text-white/60 font-sans">
            <li>
              <a href="#services" className="hover:text-[#D9A441] transition-colors">ساخت تیرورق و سوله‌های دهانه آزاد</a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D9A441] transition-colors">جرثقیل‌های دوپل سقفی صنعتی</a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D9A441] transition-colors">اسکلت‌های فلزی پیچ و مهره برج‌ها</a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D9A441] transition-colors">نورد ورق ضخیم و نواربری ورق</a>
            </li>
            <li>
              <a href="#services" className="hover:text-[#D9A441] transition-colors">برشکاری CNC اتوماتیک هوا گاز</a>
            </li>
          </ul>
        </div>

        {/* Contact info (3 cols) */}
        <div className="lg:col-span-3">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-6 border-r-2 border-[#D9A441] pr-2 leading-none">
            دفتر مرکزی و کارخانه
          </h4>
          <ul className="space-y-4 text-xs text-white/60 font-sans">
            <li className="flex items-start gap-2.5 justify-start">
              <MapPin className="w-4 h-4 text-[#D9A441] flex-shrink-0 mt-0.5" />
              <span>دفتر مرکزی: تهران، جردن، خیابان ارمغان شرقی، پلاک ۳۲</span>
            </li>
            <li className="flex items-start gap-2.5 justify-start">
              <Phone className="w-4 h-4 text-[#D9A441] flex-shrink-0 mt-0.5" />
              <span className="font-mono">۰۲۱-۸۸۸۸۴۴۴۴ | ۰۲۱-۸۸۸۸۵۵۵۵</span>
            </li>
            <li className="flex items-start gap-2.5 justify-start">
              <Mail className="w-4 h-4 text-[#D9A441] flex-shrink-0 mt-0.5" />
              <span className="font-mono">info@ironstec.industrial</span>
            </li>
            <li className="flex items-start gap-2.5 justify-start">
              <Shield className="w-4 h-4 text-[#D9A441] flex-shrink-0 mt-0.5" />
              <span>کد بهداشت صنعتی کارخانجات: ۹۰۰۲۲۴-A</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar containing branding attribution */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
        <div>
          <span>&copy; {currentYear} آیرونستک. تمامی حقوق مادی و معنوی محفوظ است.</span>
        </div>

        <div className="flex items-center gap-1">
          <span>طراحی و توسعه با بالاترین استانداردها:</span>
          {/* USER SPECIFIED EXTERNAL TRANSITION LINK (Code1Sprint) */}
          <a
            href="https://code1sprint.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D9A441] hover:text-[#F0C46A] hover:underline inline-flex items-center gap-0.5 transition-all duration-300 font-bold ml-1"
          >
            <span>Code1Sprint</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
