/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, CalendarClock, Briefcase, Award } from "lucide-react";
import { motion } from "motion/react";

export default function TrustBar() {
  const trustItems = [
    {
      id: "trust-1",
      title: "تجربه و تخصص مهندسی",
      subtitle: "بیش از ۱۵ سال سابقه مستمر در طراحی و ممیزی سازه‌های فوق سنگین فلزی",
      icon: Award,
    },
    {
      id: "trust-2",
      title: "تضمین کیفیت استاندارد",
      subtitle: "استفاده از مصالح درجه یک ذوب‌آهن با تاییدیه تست‌های جوش رادیوگرافی و آلتراسونیک",
      icon: ShieldCheck,
    },
    {
      id: "trust-3",
      title: "تحویل به موقع پروژه",
      subtitle: "زمان‌بندی دقیق ساخت، کنترل پروژه مدرن و حمل و نصب سریع در سراسر کشور",
      icon: CalendarClock,
    },
    {
      id: "trust-4",
      title: "پشتیبانی فنی همیشگی",
      subtitle: "مشاوره رایگان مهندسی سازه، تایید محاسبات و خدمات نگهداری مستمر جرثقیل‌ها",
      icon: Briefcase,
    },
  ];

  return (
    <section id="trust-bar" dir="rtl" className="relative z-10 px-6 -mt-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-black/40 backdrop-blur-md border border-white/5 rounded-sm shadow-2xl shadow-black/80">
        {trustItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="relative p-6 bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-[#D9A441]/50 transition-all duration-300 rounded-sm group text-right"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#D9A441]/5 to-transparent rounded-sm pointer-events-none" />
              <div className="flex flex-col gap-4 text-right">
                <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-white/5 border border-white/10 text-[#D9A441] group-hover:text-[#F0C46A] group-hover:border-[#D9A441]/40 transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex flex-col text-right">
                  <h3 className="text-white font-sans font-bold text-sm tracking-wide mb-1.5 group-hover:text-[#D9A441] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/40 font-sans text-xs leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
