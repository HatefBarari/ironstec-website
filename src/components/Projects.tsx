/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ExternalLink, Filter, MapPin, Calendar, HardHat } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const categories = [
    { key: "all", title: "همه پروژه‌ها" },
    { key: "shed", title: "سوله‌های بزرگ صنعتی" },
    { key: "crane", title: "تجهیزات و جرثقیل سقفی" },
    { key: "structure", title: "سازه‌های سنگین پیچ‌ومهره" },
  ];

  const projects = [
    {
      id: "p-1",
      title: "آشیانه تعمیرات هواپیمای مگا‌سازه",
      category: "shed",
      image: "/src/assets/images/hangar_steel_frame_1780573687922.jpg",
      location: "فرودگاه بین‌المللی امام خمینی",
      year: "۱۴۰۴",
      desc: "طراحی و شبیه‌سازی مقاومت باد دهانه آزاد ۷5 متری بدون ستون وسط.",
    },
    {
      id: "p-2",
      title: "جرثقیل دروازه‌ای ۵۰ تن مجتمع بندرگاهی",
      category: "crane",
      image: "/src/assets/images/gantry_crane_harbor_1780573706388.jpg",
      location: "بندر چارک، هرمزگان",
      year: "۱۴۰۳",
      desc: "ساخت دو دستگاه جرثقیل عظیم‌الجثه ریلی با رنگ رزین اپوکسی زینک‌ریچ دوقلو.",
    },
    {
      id: "p-3",
      title: "سازه‌های اسکلت فولادی پیچ‌ومهره برج هزاره",
      category: "structure",
      image: "/src/assets/images/skyscraper_bolted_steel_1780573728740.jpg",
      location: "اتوبان همت، تهران",
      year: "۱۴۰۴",
      desc: "تولید مکانیزه قطعات جوشی و ستون‌های جعبه‌ای توخالی تحت استاندارد عالی AWS.",
    },
    {
      id: "p-4",
      title: "سوله تولید و مونتاژ خط ریخته‌گری پیوسته",
      category: "shed",
      image: "/src/assets/images/casting_steel_warehouse_1780573746700.jpg",
      location: "شهرک صنعتی شمس‌آباد",
      year: "۱۴۰۳",
      desc: "سازه دوقلوی مجهز به حماله‌های نگهدارنده جرثقیل سقفی با ظرفیت ۳۲ تن.",
    },
    {
      id: "p-5",
      title: "کلگی و حماله فولادی متحرک خط تولید خودرو",
      category: "crane",
      image: "/src/assets/images/car_assembly_crane_1780573765312.jpg",
      location: "کارخانجات سایپا، تهران",
      year: "۱۴۰۲",
      desc: "بهینه‌سازی دینامیکی و استهلاک ارتعاشات کانوایر با سیستم شاسی یکپارچه صلب.",
    },
    {
      id: "p-6",
      title: "سازه فضایی و پایپ رک تصفیه‌خانه گاز",
      category: "structure",
      image: "/src/assets/images/gas_plant_rack_1780573786173.jpg",
      location: "پارس جنوبی، عسلویه",
      year: "۱۴۰۳",
      desc: "سازه گالوانیزه مقاوم در برابر اتمسفر خورنده به همراه محاسبات نوری و ضدحریق غیرفعال.",
    },
  ];

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" dir="rtl" className="py-24 bg-[#050505] relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#D9A441]/[0.01] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-right">
            <div className="flex items-center gap-3 mb-4 justify-start">
              <div className="w-12 h-[1px] bg-[#D9A441]"></div>
              <span className="text-[#D9A441] font-sans text-xs tracking-widest font-bold uppercase">RECENT PORTFOLIO</span>
            </div>
            <h2 className="text-3xl md:text-4xl text-white font-black leading-tight tracking-tight mb-2">
              پایگاه پروژه‌های <span className="text-[#D9A441] italic font-serif">اجرا شده آیرونستک</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed border-r-2 border-[#D9A441] pr-6">
              مجموعه‌ای از مدرن‌ترین و پیچیده‌ترین پروژه‌های عمرانی، نفت و گاز و تامین قطب‌های حمل بار سقفی سنگین کارخانه‌ای کشور.
            </p>
          </div>

          {/* Persian Buttons Filter tab */}
          <div className="flex flex-wrap gap-2 justify-start md:justify-end">
            {categories.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-xs font-sans transition-all duration-300 border rounded-sm ${
                  activeTab === tab.key
                    ? "bg-[#D9A441]/10 text-[#D9A441] border-[#D9A441] font-bold shadow-lg"
                    : "bg-white/5 text-white/50 border-white/10 hover:text-white"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p, index) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-[#050505] border border-white/10 rounded-sm overflow-hidden shadow-2xl hover:border-[#D9A441]/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-950/40 group-hover:bg-neutral-950/10 transition-colors duration-500 z-10" />
                  <img
                    src={p.image}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-4 right-4 bg-black/80 border border-white/10 text-[#D9A441] text-[10px] font-sans px-2.5 py-1 rounded-sm z-20">
                    {categories.find((c) => c.key === p.category)?.title || "سازه"}
                  </div>
                </div>

                {/* Content Overlay/Details Block */}
                <div className="p-6 text-right relative bg-[#050505] z-10 border-t border-white/10">
                  <h3 className="text-white text-base font-bold font-sans group-hover:text-[#D9A441] transition-colors mb-2">
                    {p.title}
                  </h3>
                  <p className="text-white/50 text-xs font-sans mb-4 leading-relaxed line-clamp-2">
                    {p.desc}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-white/40 font-sans">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>{p.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-white/30" />
                      <span>تحویل: {p.year}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
