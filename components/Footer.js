"use client";
import Link from "next/link";
import { 
  Mail,
  Phone,
  MapPin,
  Send
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white" dir="rtl">
      {/* ===== القسم العلوي ===== */}
      <div className="relative border-b border-gold-light/20">
        {/* خلفية ذهبية شفافة للزينة */}
        <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-gold/5"></div>
        
        <div className="relative px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            
            {/* ===== العمود 1: الشعار والوصف ===== */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center text-dark shadow-lg shadow-gold/30">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l4-4 4 4v14" />
                    <path d="M19 21V11l-4-4" />
                    <path d="M9 9h.01" />
                    <path d="M9 13h.01" />
                    <path d="M9 17h.01" />
                    <rect x="13" y="13" width="4" height="8" rx="0.5" />
                  </svg>
                </div>
                <div>
                  <span className="text-2xl font-bold text-white">المستشار</span>
                  <span className="block text-xs text-gold">استشارات هندسية</span>
                </div>
              </Link>
              
              <p className="text-white/60 leading-relaxed mb-6 max-w-sm">
                نقدم حلولاً هندسية متكاملة في التصميم والإشراف وإدارة المشاريع، 
                مع الالتزام بأعلى معايير الجودة والموثوقية.
              </p>
              
              {/* أيقونات التواصل */}
              <div className="flex gap-3">
                {[
                  { label: "تويتر", href: "#" },
                  { label: "فيسبوك", href: "#" },
                  { label: "انستغرام", href: "#" },
                  { label: "لينكد إن", href: "#" },
                  { label: "يوتيوب", href: "#" },
                ].map(({ label, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold hover:text-dark flex items-center justify-center transition-all duration-300 hover:scale-110 text-white/60 hover:text-dark"
                    aria-label={label}
                  >
                    {i === 0 && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    )}
                    {i === 2 && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                      </svg>
                    )}
                    {i === 3 && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    )}
                    {i === 4 && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </div>

            {/* ===== العمود 2: روابط سريعة ===== */}
            <div>
              <h3 className="text-gold font-semibold text-sm tracking-wider uppercase mb-5">روابط سريعة</h3>
              <ul className="space-y-3">
                {[
                  { label: "الرئيسية", href: "#" },
                  { label: "الخدمات", href: "#services" },
                  { label: "المشاريع", href: "#projects" },
                  { label: "من نحن", href: "#about" },
                  { label: "تواصل معنا", href: "#contact" },
                ].map(({ label, href }) => (
                  <li key={href}>
                    <Link 
                      href={href} 
                      className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

           {/* ===== العمود 3: الخدمات ===== */}
<div>
  <h3 className="text-gold font-semibold text-sm tracking-wider uppercase mb-5">خدماتنا</h3>
  <ul className="space-y-3">
    <li className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block cursor-default">
      استشارات إنشائية
    </li>
    <li className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block cursor-default">
      استشارات كهربائية
    </li>
    <li className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block cursor-default">
      استشارات ميكانيكية
    </li>
    <li className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block cursor-default">
      إدارة مشاريع
    </li>
    <li className="text-white/60 hover:text-gold transition-all duration-300 hover:pr-2 block cursor-default">
      دراسات جدوى
    </li>
  </ul>
</div>

            {/* ===== العمود 4: معلومات التواصل ===== */}
            <div>
              <h3 className="text-gold font-semibold text-sm tracking-wider uppercase mb-5">تواصل معنا</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-white/60 hover:text-white transition-colors">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span>الرياض، المملكة العربية السعودية</span>
                </li>
                <li className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="tel:+966512345678" dir="ltr">+966 51 234 5678</a>
                </li>
                <li className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                  <a href="mailto:info@mostashar.com">info@mostashar.com</a>
                </li>
              </ul>

              {/* نموذج النشرة البريدية */}
              <div className="mt-6">
                <p className="text-sm text-white/50 mb-3">اشترك في نشرتنا البريدية</p>
                <form className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-gold-light/20 text-white placeholder-white/40 focus:outline-none focus:border-gold transition-all"
                  />
                  <button
                    type="submit"
                    className="btn-gold px-5 py-2.5 rounded-lg flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    اشتراك
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== القسم السفلي ===== */}
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between py-6 gap-4">
          <p className="text-sm text-white/40 text-center md:text-right">
            © {new Date().getFullYear()}  المستشار هندسية. 
            <span className="hidden sm:inline"> جميع الحقوق محفوظة</span>
          </p>
        
        </div>
      </div>
    </footer>
  );
}