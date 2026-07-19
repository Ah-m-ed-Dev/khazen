"use client";
import Link from "next/link";
import { 
  Building2, 
  Lightbulb, 
  Wrench, 
  ClipboardCheck,
  PenTool,
  Users
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Building2,
      title: "استشارات إنشائية",
      description: "تصميم وتحليل المنشآت الخرسانية والمعدنية، مع دراسة الأحمال والزلازل.",
      href: "/services/structural",
    },
    {
      icon: Lightbulb,
      title: "استشارات كهربائية",
      description: "حلول متكاملة للأنظمة الكهربائية، الإضاءة، الطاقة المتجددة، والأتمتة.",
      href: "/services/electrical",
    },
    {
      icon: Wrench,
      title: "استشارات ميكانيكية",
      description: "تصميم أنظمة التكييف، التهوية، السباكة، والمصاعد، مع حلول موفرة للطاقة.",
      href: "/services/mechanical",
    },
    {
      icon: ClipboardCheck,
      title: "إدارة المشاريع",
      description: "إدارة متكاملة للمشاريع الهندسية من التخطيط وحتى التسليم، مع ضمان الجودة.",
      href: "/services/project-management",
    },
    {
      icon: PenTool,
      title: "التصميم المعماري",
      description: "تصاميم معمارية مبتكرة تجمع بين الجمال والوظيفة، مع مراعاة الاستدامة.",
      href: "/services/architecture",
    },
    {
      icon: Users,
      title: "دراسات الجدوى",
      description: "دراسات جدوى اقتصادية وفنية للمشاريع، مع تحليل المخاطر والعوائد.",
      href: "/services/feasibility",
    },
  ];

  return (
    <section className="relative py-16 overflow-hidden md:py-24" dir="rtl">
      {/* خلفية متدرجة احترافية */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gold-light/10"></div>
      
      {/* عنصر زخرفي ذهبي */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* ===== عنوان القسم ===== */}
        <div className="max-w-3xl mx-auto mb-12 text-center md:mb-16">
         
          <p className="text-3xl font-semibold tracking-wider text-gold uppercase">
            خدماتنا
          </p>
           <div className="flex justify-center mb-4">
            <span className="gold-line"></span>
          </div>
          <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            حلول هندسية <span className="text-gold">متكاملة</span>
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            نقدم مجموعة متكاملة من الخدمات الهندسية لتلبية احتياجات مشاريعكم
          </p>
        </div>

        {/* ===== شبكة الخدمات ===== */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Link
              key={i}
              href={service.href}
              className="group relative p-6 transition-all duration-300 bg-white/70 backdrop-blur-sm border border-gold-light/20 rounded-2xl hover:shadow-xl hover:border-gold hover:-translate-y-1 hover:bg-white/90"
            >
              {/* أيقونة ذهبية */}
              <div className="inline-flex p-3 mb-4 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-colors duration-300">
                <service.icon className="w-6 h-6" />
              </div>

              {/* العنوان */}
              <h3 className="text-xl font-bold text-dark group-hover:text-gold transition-colors">
                {service.title}
              </h3>

              {/* الوصف */}
              <p className="mt-2 text-base leading-relaxed text-dark/60">
                {service.description}
              </p>

              {/* سهم ذهبي عند المرور */}
              <div className="absolute left-6 bottom-6 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}