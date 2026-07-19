// app/layout.js
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ 
  subsets: ["arabic"],
  variable: "--font-cairo",
  weight: ["400", "600", "700"],
});

const tajawal = Tajawal({
  subsets: ["arabic"],
  variable: "--font-tajawal",
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "المستشار الهندسية - استشارات هندسية",
  description: "شركة معماريون للاستشارات الهندسية - حلول متكاملة في التصميم والإشراف وإدارة المشاريع",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} ${tajawal.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}