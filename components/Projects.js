// components/sections/Projects.jsx
"use client";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ArrowLeft, MapPin, Building2, Ruler, ChevronRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "برج النخيل السكني",
      category: "مباني سكنية",
      location: "الرياض",
      area: "12,500 م²",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070",
      description: "برج سكني مكون من 30 طابقاً يضم 200 وحدة سكنية فاخرة",
    },
    {
      id: 2,
      title: "مجمع الأعمال الذكي",
      category: "مباني إدارية",
      location: "جدة",
      area: "8,700 م²",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
      description: "مجمع إداري ذكي بمعايير الاستدامة العالمية",
    },
    {
      id: 3,
      title: "منتجع البحر الأحمر",
      category: "سياحة وترفيه",
      location: "الخبر",
      area: "25,000 م²",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070",
      description: "منتجع سياحي متكامل على شاطئ البحر الأحمر",
    },
    {
      id: 4,
      title: "مدينة المعرفة",
      category: "مشاريع تعليمية",
      location: "الدمام",
      area: "18,000 م²",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=2070",
      description: "مجمع تعليمي يضم مدارس وكليات ومعامل بحثية",
    },
  ];

  const scrollRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showLeftArrow, setShowLeftArrow] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 20);
    }
  };

  return (
    <section className="py-16 bg-gold-light/5 md:py-24" dir="rtl">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* ===== عنوان القسم ===== */}
        <div className="max-w-3xl mx-auto mb-12 text-center md:mb-16">
          <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            أحدث <span className="text-gold">مشاريعنا</span>
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            نقدم تصاميم وحلول هندسية مبتكرة لمشاريع متنوعة
          </p>
        </div>

        {/* ===== شبكة المشاريع ===== */}
        <div className="relative">
          {/* حاوية السحب مع تأثير اهتزاز واضح */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className={`
              flex gap-6 overflow-x-auto pb-4 scroll-smooth
              ${isMobile ? "min-w-full animate-shake" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"}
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
            {projects.map((project) => (
              <div
                key={project.id}
                className={`
                  group relative overflow-hidden rounded-2xl bg-white border border-gold-light/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/40
                  ${isMobile ? "min-w-[280px] flex-shrink-0" : ""}
                `}
              >
                {/* ===== صورة المشروع ===== */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent"></div>
                  
                  {/* ===== تصنيف المشروع ===== */}
                  <div className="absolute top-4 right-4 px-3 py-1 text-xs font-medium text-dark bg-gold/90 backdrop-blur-sm rounded-full shadow-lg">
                    {project.category}
                  </div>

                  {/* ===== أيقونة المباني ===== */}
                  <div className="absolute bottom-4 right-4 p-2 bg-gold/20 backdrop-blur-sm rounded-lg border border-gold/30">
                    <Building2 className="w-5 h-5 text-gold" />
                  </div>
                </div>

                {/* ===== معلومات المشروع ===== */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-dark group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2 text-sm leading-relaxed text-dark/60 line-clamp-2">
                    {project.description}
                  </p>

                  {/* ===== تفاصيل إضافية ===== */}
                  <div className="flex items-center gap-4 mt-3 text-xs text-dark/50">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      {project.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-gold" />
                      {project.area}
                    </span>
                  </div>

                  {/* ===== زر عرض التفاصيل ===== */}
                  <div className="mt-4 pt-4 border-t border-gold-light/10">
                    <button className="flex items-center gap-2 text-sm font-medium text-gold transition-all duration-300 hover:gap-3">
                      <span>عرض التفاصيل</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ===== سهم واحد لليسار مع نبض واضح ===== */}
          {isMobile && showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute top-1/2 right-2 -translate-y-1/2 z-10 p-3 bg-white/95 rounded-full shadow-xl border-2 border-gold text-gold hover:bg-gold hover:text-dark transition-all duration-300 animate-pulse-gold"
              aria-label="السحب لليسار"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      {/* ===== أنيميشن الاهتزاز والنبض ===== */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10% { transform: translateX(-15px); }
          20% { transform: translateX(15px); }
          30% { transform: translateX(-10px); }
          40% { transform: translateX(10px); }
          50% { transform: translateX(-5px); }
          60% { transform: translateX(5px); }
          70%, 100% { transform: translateX(0); }
        }
        .animate-shake {
          animation: shake 2.5s ease-in-out infinite;
        }

        @keyframes pulse-gold {
          0%, 100% { 
            transform: translateY(-50%) scale(1);
            box-shadow: 0 0 0 0 rgba(212, 168, 71, 0.4);
          }
          50% { 
            transform: translateY(-50%) scale(1.1);
            box-shadow: 0 0 20px 10px rgba(212, 168, 71, 0.2);
          }
        }
        .animate-pulse-gold {
          animation: pulse-gold 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}