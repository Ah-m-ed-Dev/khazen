// components/layout/Header.jsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      const headerHeight = 80;
      const sectionPosition = section.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top: sectionPosition,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-in-out
        ${scrolled 
          ? "top-4 inset-x-4 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-gold-light py-3" 
          : "bg-transparent py-4"
        }
      `}
      dir="rtl"
    >
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* الشعار */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`
                w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500
                ${scrolled 
                  ? "bg-gold text-black shadow-md shadow-gold/30" 
                  : "bg-white/20 text-white backdrop-blur-sm"
                }
              `}>
                <svg 
                  className="w-6 h-6" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V7l4-4 4 4v14" />
                  <path d="M19 21V11l-4-4" />
                  <path d="M9 9h.01" />
                  <path d="M9 13h.01" />
                  <path d="M9 17h.01" />
                  <rect x="13" y="13" width="4" height="8" rx="0.5" />
                </svg>
              </div>
              
              <div className="flex items-baseline gap-1.5">
                <span className={`
                  text-xl font-bold transition-colors duration-500
                  ${scrolled ? "text-dark" : "text-white"}
                `}>
                  المستشار
                </span>
                <span className={`
                  text-xs font-light transition-colors duration-500
                  ${scrolled ? "text-gold" : "text-gold-light"}
                `}>
                  الهندسية
                </span>
              </div>
            </Link>
          </div>

          {/* زر القائمة للجوال */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`
              p-2 rounded-xl lg:hidden transition-all duration-300
              ${scrolled 
                ? "text-dark hover:bg-gold-light/50" 
                : "text-white hover:bg-white/10"
              }
            `}
            aria-label="تبديل القائمة"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* الروابط - سطح المكتب */}
          <nav className={`
            hidden lg:flex lg:items-center lg:gap-8 xl:gap-10
            ${scrolled ? "text-dark" : "text-white/90"}
          `}>
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, 'services')}
              className="text-sm font-medium transition-all duration-300 hover:text-gold cursor-pointer"
            >
              الخدمات
            </a>
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')}
              className="text-sm font-medium transition-all duration-300 hover:text-gold cursor-pointer"
            >
              المشاريع
            </a>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="text-sm font-medium transition-all duration-300 hover:text-gold cursor-pointer"
            >
              من نحن
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className={`
                px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer
                ${scrolled 
                  ? "btn-gold shadow-md shadow-gold/25" 
                  : "border-2 border-gold text-white hover:bg-gold hover:text-dark"
                }
              `}
            >
              اتصل بنا
            </a>
          </nav>
        </div>

        {/* ===== القائمة الجانبية للجوال ===== */}
        <div className={`
          lg:hidden fixed inset-x-4 top-20 bg-white/95 backdrop-blur-xl shadow-2xl 
          rounded-2xl border border-gold-light/30 transition-all duration-300 ease-in-out overflow-hidden
          ${isOpen ? "max-h-[calc(100vh-6rem)] py-6 opacity-100" : "max-h-0 py-0 opacity-0"}
        `}>
          <nav className="flex flex-col px-6 space-y-4 text-right">
            <Link 
              href="/" 
              className="text-dark hover:text-gold font-medium py-2 border-b border-gold-light/20"
              onClick={() => setIsOpen(false)}
            >
              الرئيسية
            </Link>
            <a 
              href="#services" 
              onClick={(e) => scrollToSection(e, 'services')}
              className="text-dark hover:text-gold font-medium py-2 border-b border-gold-light/20 cursor-pointer"
            >
              الخدمات
            </a>
            <a 
              href="#projects" 
              onClick={(e) => scrollToSection(e, 'projects')}
              className="text-dark hover:text-gold font-medium py-2 border-b border-gold-light/20 cursor-pointer"
            >
              المشاريع
            </a>
            <a 
              href="#about" 
              onClick={(e) => scrollToSection(e, 'about')}
              className="text-dark hover:text-gold font-medium py-2 border-b border-gold-light/20 cursor-pointer"
            >
              من نحن
            </a>
            <a 
              href="#contact" 
              onClick={(e) => scrollToSection(e, 'contact')}
              className="btn-gold text-center font-medium py-3 rounded-xl block cursor-pointer"
            >
              اتصل بنا
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}