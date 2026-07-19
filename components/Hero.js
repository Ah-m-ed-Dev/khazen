// components/sections/Hero.jsx
"use client";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-dark flex items-center" dir="rtl">
      {/* خلفية ديناميكية للجوال وسطح المكتب */}
      <div className="absolute inset-0">
        <Image
          className="object-cover w-full h-full opacity-40"
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070"
          alt="هندسة معمارية"
          fill
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/70 to-transparent"></div>
      </div>

      {/* ===== المحتوى الرئيسي ===== */}
      <div className="relative z-10 w-full py-20">
        <div className="px-6 mx-auto sm:px-8 lg:px-12 max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-gold font-semibold tracking-wider mb-4">استشارات هندسية</p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
              نبني <span className="text-gold">المستقبل</span>
              <br />بهندسة متقنة
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              نقدم حلولاً هندسية متكاملة في التصميم والإشراف وإدارة المشاريع،
              مع الالتزام بأعلى معايير الجودة والموثوقية.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                href="#contact"
                className="btn-gold px-8 py-4 text-lg shadow-lg shadow-gold/25"
              >
                اطلب استشارة
              </Link>
              <Link
                href="#projects"
                className="px-8 py-4 border border-gold/40 text-white rounded-full font-semibold transition hover:bg-gold hover:text-dark flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                معرض الأعمال
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}