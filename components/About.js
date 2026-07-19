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
  Handshake
} from "lucide-react";

export default function About() {
  const stats = [
    { number: "+120", label: "مشروع منفذ", icon: Building2 },
    { number: "+80", label: "عميل سعيد", icon: Users },
    { number: "+15", label: "جائزة هندسية", icon: Trophy },
    { number: "+10", label: "سنوات خبرة", icon: Calendar },
  ];

  const features = [
    { icon: Rocket, label: "تصميم احترافي" },
    { icon: CheckCircle, label: "إدارة مشاريع" },
    { icon: Shield, label: "حلول مبتكرة" },
    { icon: Handshake, label: "دعم مستمر" },
  ];

  return (
    <section className="py-16 bg-gold-light/5 md:py-24" dir="rtl">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* ===== عنوان القسم ===== */}
        <div className="max-w-3xl mx-auto mb-12 text-center md:mb-16">
          <p className="text-3xl font-semibold tracking-wider text-gold uppercase">
            من نحن
          </p>
          <div className="flex justify-center mb-4">
            <span className="gold-line"></span>
          </div>
          <h2 className="text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            شريكك الموثوق في <span className="text-gold">الاستشارات الهندسية</span>
          </h2>
          <p className="mt-4 text-2xl text-dark/60">
            نقدم حلولاً هندسية متكاملة بأعلى معايير الجودة والموثوقية
          </p>
        </div>

        {/* ===== المحتوى الرئيسي ===== */}
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* ===== الجانب الأيمن: الصورة ===== */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070"
                alt="فريق العمل الهندسي"
                width={600}
                height={500}
                className="object-cover w-full h-[400px] lg:h-[500px] rounded-3xl shadow-2xl"
              />
              {/* خلفية ذهبية للزينة */}
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gold/20 rounded-3xl -z-10"></div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/10 rounded-full -z-10"></div>
            </div>
          </div>

          {/* ===== الجانب الأيسر: المحتوى ===== */}
          <div className="order-1 lg:order-2">
            {/* الوصف */}
            <div className="space-y-4 text-lg leading-relaxed text-dark/70">
              <p>
                نحن شركة معماريون للاستشارات الهندسية، نقدم حلولاً متكاملة في مجالات
                التصميم والإشراف وإدارة المشاريع.
              </p>
              <p>
                نعمل مع نخبة من المهندسين والمختصين لضمان تحقيق أعلى مستويات الجودة
                والموثوقية في كل مشروع، مع الالتزام بالمعايير العالمية.
              </p>
            </div>

            {/* ===== المميزات ===== */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {features.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 transition-all duration-300 rounded-xl hover:bg-gold/5 hover:border-gold/20">
                  <div className="p-2 rounded-lg bg-gold/10 text-gold">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-lg font-medium text-dark">{item.label}</span>
                </div>
              ))}
            </div>

            {/* ===== الأزرار ===== */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link href="#about" className="btn-gold px-8 py-3">
                المزيد عنا
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 text-gold border-2 border-gold rounded-full font-semibold transition-all duration-300 hover:bg-gold hover:text-dark"
              >
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>

        {/* ===== الإحصائيات ===== */}
        <div className="grid grid-cols-2 gap-6 mt-16 lg:grid-cols-4 md:mt-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-6 text-center transition-all duration-300 bg-white border border-gold-light/20 rounded-2xl hover:shadow-xl hover:border-gold hover:-translate-y-1 group"
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-colors duration-300">
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="text-3xl font-bold text-gold sm:text-4xl">
                {stat.number}
              </div>
              <div className="mt-1 text-sm text-dark/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}