// components/sections/About.jsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { 
  Building2, 
  Users, 
  Trophy, 
  Calendar,
  CheckCircle,
  Rocket,
  Shield,
  Handshake,
  ArrowLeft,
  Star
} from "lucide-react";

export default function About() {
  const stats = [
    { number: "+120", label: "مشروع منفذ", icon: Building2 },
    { number: "+80", label: "عميل سعيد", icon: Users },
    { number: "+15", label: "جائزة هندسية", icon: Trophy },
    { number: "+10", label: "سنوات خبرة", icon: Calendar },
  ];

  const features = [
    { icon: Rocket, label: "تصميم معماري مبتكر" },
    { icon: CheckCircle, label: "إدارة مشاريع احترافية" },
    { icon: Shield, label: "حلول هندسية متكاملة" },
    { icon: Handshake, label: "دعم ومتابعة مستمرة" },
  ];

  return (
    <section className="relative py-16 overflow-hidden md:py-24 bg-gold-light/5" dir="rtl">
      {/* ===== عناصر زخرفية ===== */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* ===== عنوان القسم ===== */}
        <div className="max-w-3xl mx-auto mb-16 text-center md:mb-20">
         
          <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            شريكك الموثوق في <span className="text-gold">الهندسة المعمارية</span>
          </h2>
          <div className="flex justify-center mt-4">
            <span className="gold-line"></span>
          </div>
          <p className="mt-4 text-lg text-dark/60">
            نقدم تصاميم معمارية وحلول هندسية متكاملة بأعلى معايير الجودة والإبداع
          </p>
        </div>

        {/* ===== المحتوى الرئيسي ===== */}
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ===== الجانب الأيمن: صورة المهندسين ===== */}
          <div className="relative order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold/20 to-gold/5 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="مهندسون معماريون"
                  width={600}
                  height={500}
                  className="object-cover w-full h-[400px] lg:h-[500px] rounded-3xl shadow-2xl"
                />
                {/* ===== خلفيات ذهبية للزينة ===== */}
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gold/10 rounded-3xl -z-10"></div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/5 rounded-full -z-10"></div>

      {/* ===== بطاقة إحصائية عائمة ===== */}
<div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-4 sm:p-5 border border-gold-light/20 z-20">
  <div className="flex items-center gap-3 sm:gap-4">
    <div className="p-2.5 sm:p-3 rounded-full bg-gold text-white shadow-lg shadow-gold/30">
      <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
    </div>
    <div>
      <div className="text-lg sm:text-2xl font-bold text-dark">+10</div>
      <div className="text-xs sm:text-sm text-dark/50 font-medium">سنة خبرة</div>
      </div>
                    </div>
                  </div>
                </div>
            </div>
          </div>

          {/* ===== الجانب الأيسر: المحتوى ===== */}
          <div className="order-1 lg:order-2">
            {/* ===== المميزات ===== */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((item, i) => (
                <div key={i} className="flex items-center gap-2 p-3 transition-all duration-300 border border-gold-light/10 rounded-xl hover:bg-gold/5 hover:border-gold/20 group">
                  <div className="p-1.5 rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-colors duration-300">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-dark">{item.label}</span>
                </div>
              ))}
            </div>

            {/* ===== الوصف ===== */}
            <div className="space-y-4 text-base leading-relaxed text-dark/70">
              <p>
                نحن شركة <span className="text-gold font-semibold">المستشار</span>  الهندسية،
                نقدم حلولاً معمارية وهندسية متكاملة في مجالات التصميم والإشراف وإدارة المشاريع.
              </p>
              <p>
                نعمل مع نخبة من المهندسين المعماريين والمختصين لضمان تحقيق أعلى مستويات
                الإبداع والجودة في كل مشروع، مع الالتزام بالمعايير العالمية.
              </p>
            </div>

            {/* ===== الأزرار ===== */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="#about" className="btn-gold px-8 py-3 flex items-center gap-2">
                <span>المزيد عنا</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 text-gold border-2 border-gold rounded-full font-semibold transition-all duration-300 hover:bg-gold hover:text-dark flex items-center gap-2"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
{/* ===== الإحصائيات ===== */}
<div className="grid grid-cols-2 gap-4 mt-12 sm:grid-cols-4 sm:gap-8 md:mt-20">
  {stats.map((stat, i) => (
    <div
      key={i}
      className="group text-center transition-all duration-300 hover:scale-105"
    >
      {/* أيقونة ذهبية */}
      <div className="flex justify-center mb-2">
        <div className="p-2.5 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-all duration-300">
          <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      </div>
      
      {/* الرقم */}
      <div className="text-2xl font-bold text-gold sm:text-3xl md:text-4xl">
        {stat.number}
      </div>
      
      {/* التصنيف */}
      <div className="mt-1 text-sm text-dark/60">{stat.label}</div>
    </div>
  ))}
</div>
      </div>
    </section>
  );
}