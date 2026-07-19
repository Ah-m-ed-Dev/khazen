// components/sections/Projects.jsx
"use client";
import Image from "next/image";
import { ArrowLeft, MapPin, Building2, Ruler } from "lucide-react";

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

  return (
    <section className="py-16 bg-gold-light/5 md:py-24" dir="rtl">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* =====  المشاريع ===== */}
       <div className="max-w-3xl mx-auto mb-12 text-center md:mb-16">
  <p className="text-3xl font-semibold tracking-wider text-gold uppercase">
    المشاريع
  </p>
  <div className="flex justify-center mb-4">
    <span className="gold-line"></span>
  </div>
  <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
    أحدث <span className="text-gold">مشاريعنا</span>
  </h2>
  <p className="mt-4 text-lg text-dark/60">
    نقدم تصاميم وحلول هندسية مبتكرة لمشاريع متنوعة
  </p>
</div>

        {/* ===== شبكة المشاريع ===== */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl bg-white border border-gold-light/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/40"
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

   
      </div>
    </section>
  );
}