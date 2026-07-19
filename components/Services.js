"use client";
import { useRef, useEffect, useState } from "react";
import { 
  Building2, 
  Lightbulb, 
  Wrench, 
  ClipboardCheck,
  PenTool,
  Users,
  ChevronRight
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

  const scrollRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const intervalRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  // ===== تحديد الجوال بعد تحميل الصفحة =====
  useEffect(() => {
    setIsClient(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // ===== التمرير التلقائي =====
  useEffect(() => {
    if (!isClient || !isMobile || isHovered || !scrollRef.current) {
      return;
    }

    const startAutoScroll = () => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: 180, behavior: "smooth" });
        }
      }
    };

    const initialTimer = setTimeout(startAutoScroll, 500);
    intervalRef.current = setInterval(startAutoScroll, 800);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalRef.current);
    };
  }, [isClient, isMobile, isHovered]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 20);
    }
  };

  // ===== منع الـ Hydration Mismatch =====
  if (!isClient) {
    // نرجع نسخة بسيطة أثناء التحميل الأولي
    return (
      <section className="relative py-16 overflow-hidden md:py-24" dir="rtl">
        <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-3xl mx-auto mb-8 text-center md:mb-12">
            <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
              حلول هندسية <span className="text-gold">متكاملة</span>
            </h2>
            <p className="mt-4 text-lg text-dark/60">
              نقدم مجموعة متكاملة من الخدمات الهندسية لتلبية احتياجات مشاريعكم
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div key={i} className="p-6 bg-white/70 backdrop-blur-sm border border-gold-light/20 rounded-2xl">
                <div className="inline-flex p-3 mb-4 rounded-xl bg-gold/10 text-gold">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-dark">{service.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-dark/60">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-16 overflow-hidden md:py-24" dir="rtl">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-gold-light/10"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-3xl mx-auto mb-8 text-center md:mb-12">
          <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            حلول هندسية <span className="text-gold">متكاملة</span>
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            نقدم مجموعة متكاملة من الخدمات الهندسية لتلبية احتياجات مشاريعكم
          </p>
        </div>

        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            className={`
              flex gap-6 overflow-x-auto pb-4 scroll-smooth
              ${isMobile ? "min-w-full animate-shake" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}
              [&::-webkit-scrollbar]:hidden
              [-ms-overflow-style:none]
              [scrollbar-width:none]
            `}
            style={{
              animationDuration: "2.5s",
              animationIterationCount: "infinite",
              animationTimingFunction: "ease-in-out"
            }}
          >
            {services.map((service, i) => (
              <div
                key={i}
                className={`
                  group relative p-6 transition-all duration-300 bg-white/70 backdrop-blur-sm border border-gold-light/20 rounded-2xl hover:shadow-xl hover:border-gold hover:-translate-y-1 hover:bg-white/90
                  ${isMobile ? "w-[280px] min-w-[280px] max-w-[280px] flex-shrink-0" : "w-full"}
                  cursor-default
                `}
              >
                <div className="inline-flex p-3 mb-4 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-colors duration-300">
                  <service.icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-dark group-hover:text-gold transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2 text-base leading-relaxed text-dark/60 line-clamp-3">
                  {service.description}
                </p>

                <div className="absolute left-6 bottom-6 text-gold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {isMobile && showLeftArrow && (
            <button
              onClick={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollBy({ left: -280, behavior: "smooth" });
                }
              }}
              className="absolute top-1/2 right-2 -translate-y-1/2 z-10 p-3 bg-white/95 rounded-full shadow-xl border-2 border-gold text-gold hover:bg-gold hover:text-dark transition-all duration-300 animate-pulse-gold"
              aria-label="السحب لليسار"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}