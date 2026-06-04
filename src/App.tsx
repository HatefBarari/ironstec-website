/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import ThreeShowcase from "./components/ThreeShowcase";
import AboutCompany from "./components/AboutCompany";
import Projects from "./components/Projects";
import WhyChooseUs from "./components/WhyChooseUs";
import FAQSection from "./components/FAQSection";
import ProcessSection from "./components/ProcessSection";
import Testimonials from "./components/Testimonials";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { Check, ClipboardList, Package, Layers3 } from "lucide-react";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden selection:bg-amber-500/30 font-sans">
      
      {/* 1. Header */}
      <Header />

      {/* 2. Hero Section with 3D Truss Background */}
      <Hero />

      {/* 3. Floating Glassmorphism Trustbar */}
      <TrustBar />

      {/* 4. Core Services Bento Grid */}
      <Services />

      {/* 5. 3D Showcase Section (React Three Fiber Equivalent) */}
      <section id="showcase-3d" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-amber-500/[0.015] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Golden reflects ThreeJS Showcase component */}
            <div className="lg:col-span-7 w-full order-2 lg:order-1">
              <ThreeShowcase />
            </div>

            {/* Right side: Engineering Precision Specs & details */}
            <div className="lg:col-span-5 text-right w-full order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-amber-500 font-mono text-[10px] tracking-widest font-bold">DIGITAL SIMULATOR</span>
              </div>

              <h2 className="text-3xl md:text-4xl text-white font-black leading-tight tracking-tight mb-6">
                شبیه‌سازی و <br />
                <span className="text-amber-500">کیفیت ابعادی زیر میکروسکوپ</span>
              </h2>

              <p className="text-neutral-300 text-sm leading-relaxed mb-8">
                تک‌تک المان‌های سازه‌ای آیرونستک پیش از ساخت کارگاهی، در دپارتمان مدل‌سازی شبیه‌سازی دیجیتال شده و انطباق تلورانس‌های تکیه‌گاهی آنها بر حسب صدم میلی‌متر مورد ارزیابی مجدد قرار می‌گیرد.
              </p>

              {/* Interactive checklist of certifications */}
              <div className="space-y-4">
                
                <div className="p-4 bg-neutral-900/30 border border-neutral-800/60 rounded-xl hover:border-amber-500/10 transition-colors flex items-start gap-3 justify-start">
                  <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-bold mb-1">استانداردهای بین‌المللی متریال</h4>
                    <p className="text-neutral-400 text-xs">تطابق با استانداردهای ASTM A36 و ورق‌های آلیاژی پرمقاومت ST52-3</p>
                  </div>
                </div>

                <div className="p-4 bg-neutral-900/30 border border-neutral-800/60 rounded-xl hover:border-amber-500/10 transition-colors flex items-start gap-3 justify-start">
                  <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-bold mb-1">دقت مونتاژ در درگاه‌های فیکسچری</h4>
                    <p className="text-neutral-400 text-xs">مونتاژ کلیه لتیس‌ها و ستون‌های باکسی منطبق بر شابلون صلب کارخانه‌ای</p>
                  </div>
                </div>

                <div className="p-4 bg-neutral-900/30 border border-neutral-800/60 rounded-xl hover:border-amber-500/10 transition-colors flex items-start gap-3 justify-start">
                  <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg border border-amber-500/20">
                    <Layers3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-bold mb-1">تست چندمرحله‌ای سختی‌سنجی پوشش</h4>
                    <p className="text-neutral-400 text-xs">ممیزی ضخامت لایه‌ رنگ‌آمیزی بر حسب میکرومتر به کمک مدرن‌ترین الکامترها</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Company Story & Dynamic Counter stats */}
      <AboutCompany />

      {/* 7. Masonry Portfolio Showcase */}
      <Projects />

      {/* 8. Vertical Chronological Competencies Timeline */}
      <WhyChooseUs />

      {/* 8.5 Accordion FAQ Section */}
      <FAQSection />

      {/* 9. Execution Timeline Progress Steps */}
      <ProcessSection />

      {/* 10. Automated looper Testimonials */}
      <Testimonials />

      {/* 11. Sparks Flyer Contact CTA Banner */}
      <CTASection />

      {/* 12. Complete Detailed Persian Footer with Code1Sprint Attribution */}
      <Footer />

    </div>
  );
}
