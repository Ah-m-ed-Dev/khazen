// components/sections/Contact.jsx
"use client";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Send
} from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "العنوان",
      details: "الرياض، المملكة العربية السعودية",
    },
    {
      icon: Phone,
      title: "الهاتف",
      details: "+966 51 234 5678",
      link: "tel:+966512345678",
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      details: "info@mostashar.com",
      link: "mailto:info@mostashar.com",
    },
    {
      icon: Clock,
      title: "ساعات العمل",
      details: "الأحد - الخميس: 9:00 ص - 6:00 م",
    },
  ];

  return (
    <section className="py-16 bg-dark md:py-24" dir="rtl">
      <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
        {/* ===== عنوان القسم ===== */}
        <div className="max-w-3xl mx-auto mb-12 text-center md:mb-16">
          <p className="text-sm font-semibold tracking-wider text-gold uppercase">
            تواصل معنا
          </p>
          <div className="flex justify-center mb-4">
            <span className="gold-line"></span>
          </div>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            نرحب <span className="text-gold">بتواصلكم</span>
          </h2>
          <p className="mt-4 text-lg text-white/60">
            فريقنا جاهز للإجابة على استفساراتكم على مدار الساعة
          </p>
        </div>

        {/* ===== بطاقات التواصل ===== */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactInfo.map((item, i) => (
            <div
              key={i}
              className="group p-6 text-center transition-all duration-300 bg-white/5 border border-gold-light/10 rounded-2xl hover:bg-white/10 hover:border-gold/40 hover:-translate-y-1"
            >
              {/* ===== أيقونة ذهبية ===== */}
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-dark transition-colors duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
              </div>

              {/* ===== العنوان ===== */}
              <h3 className="text-lg font-bold text-white">
                {item.title}
              </h3>

              {/* ===== التفاصيل ===== */}
              {item.link ? (
                <a
                  href={item.link}
                  className="block mt-2 text-sm text-white/60 hover:text-gold transition-colors duration-300"
                >
                  {item.details}
                </a>
              ) : (
                <p className="mt-2 text-sm text-white/60">
                  {item.details}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* ===== نموذج التواصل (للعرض فقط) ===== */}
        <div className="mt-16 overflow-hidden border border-gold-light/10 rounded-3xl bg-white/5 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* ===== الجانب الأيمن: معلومات إضافية ===== */}
            <div className="p-8 lg:col-span-2 bg-gold/5 lg:p-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gold/20 text-gold">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold tracking-wider text-gold uppercase">
                  أرسل لنا رسالة
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white">
                لديك استفسار؟
              </h3>
              <p className="mt-3 text-white/60">
                تواصل معنا وسنرد عليك في أقرب وقت ممكن.
                فريقنا المتخصص جاهز لتقديم الدعم والمساعدة.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Phone, text: "+966 51 234 5678", link: "tel:+966512345678" },
                  { icon: Mail, text: "info@mostashar.com", link: "mailto:info@mostashar.com" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    className="flex items-center gap-3 text-white/60 hover:text-gold transition-colors duration-300"
                  >
                    <item.icon className="w-5 h-5 text-gold" />
                    <span>{item.text}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* ===== الجانب الأيسر: النموذج ===== */}
            <div className="p-8 lg:col-span-3 lg:p-12">
              <form className="space-y-5">
                {/* صف مكون من عمودين */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block mb-2 text-sm font-medium text-white/70">
                      الاسم الكامل
                    </label>
                    <input
                      type="text"
                      placeholder="أدخل اسمك"
                      className="w-full px-4 py-3 transition-all duration-300 bg-white/5 border border-gold-light/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium text-white/70">
                      البريد الإلكتروني
                    </label>
                    <input
                      type="email"
                      placeholder="أدخل بريدك"
                      className="w-full px-4 py-3 transition-all duration-300 bg-white/5 border border-gold-light/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    />
                  </div>
                </div>

                {/* الموضوع */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-white/70">
                    الموضوع
                  </label>
                  <input
                    type="text"
                    placeholder="موضوع الرسالة"
                    className="w-full px-4 py-3 transition-all duration-300 bg-white/5 border border-gold-light/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                  />
                </div>

                {/* الرسالة */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-white/70">
                    الرسالة
                  </label>
                  <textarea
                    rows="4"
                    placeholder="اكتب رسالتك هنا..."
                    className="w-full px-4 py-3 transition-all duration-300 bg-white/5 border border-gold-light/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                  ></textarea>
                </div>

                {/* زر الإرسال */}
                <button
                  type="submit"
                  className="btn-gold w-full py-4 text-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  إرسال الرسالة
                </button>

                <p className="text-xs text-center text-white/30">
                  * هذا النموذج للعرض فقط، لن يتم إرسال أي بيانات
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}