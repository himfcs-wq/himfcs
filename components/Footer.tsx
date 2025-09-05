
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2025);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#1c4c84] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-reverse space-x-3">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src="https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/ab51987355ee20d6ece3397281cb229e.png" 
                  alt="شركة أفق العالمية" 
                  className="w-12 h-12 object-contain filter brightness-0 invert"
                />
              </div>
              <div>
                <h3 className="font-bold text-lg">شركة أفق العالمية</h3>
                <p className="text-[#d6dde8] text-sm">نحو آفاق جديدة في عالم الأعمال</p>
              </div>
            </div>
            <p className="text-[#d6dde8] text-sm leading-relaxed">
              نقدم خدمات استشارية متخصصة في المجالات المالية والإدارية لمساعدة الشركات على تحقيق أهدافها وتطوير أعمالها.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="space-y-4" aria-labelledby="footer-nav-heading">
            <h4 id="footer-nav-heading" className="font-bold text-lg">روابط سريعة</h4>
            <div className="space-y-2">
              <Link 
                href="/" 
                className="block text-[#d6dde8] hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white rounded px-1 py-1"
                aria-label="الصفحة الرئيسية"
              >
                الرئيسية
              </Link>
              <Link 
                href="/about" 
                className="block text-[#d6dde8] hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white rounded px-1 py-1"
                aria-label="معلومات عن الشركة"
              >
                من نحن
              </Link>
              <Link 
                href="/services" 
                className="block text-[#d6dde8] hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white rounded px-1 py-1"
                aria-label="خدماتنا الاستشارية"
              >
                خدماتنا
              </Link>
              <Link 
                href="/blog" 
                className="block text-[#d6dde8] hover:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white rounded px-1 py-1"
                aria-label="مدونة المقالات"
              >
                المدونة
              </Link>
            </div>
          </nav>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">خدماتنا</h4>
            <div className="space-y-2">
              <p className="text-[#d6dde8] text-sm">الاستشارات المالية</p>
              <p className="text-[#d6dde8] text-sm">الاستشارات الإدارية</p>
              <p className="text-[#d6dde8] text-sm">تطوير الأعمال</p>
              <p className="text-[#d6dde8] text-sm">التخطيط الاستراتيجي</p>
            </div>
          </div>

          {/* Contact Info */}
          <address className="space-y-4 not-italic">
            <h4 className="font-bold text-lg">تواصل معنا</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-reverse space-x-3">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-map-pin-line text-[#8ca4c4]" aria-hidden="true"></i>
                </div>
                <p className="text-[#d6dde8] text-sm">اليمن</p>
              </div>
              <div className="flex items-center space-x-reverse space-x-3">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-phone-line text-[#8ca4c4]" aria-hidden="true"></i>
                </div>
                <div className="text-[#d6dde8] text-sm">
                  <a href="tel:+967772022499" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">
                    +967 772 022 499
                  </a>
                  <span className="mx-2">|</span>
                  <a href="tel:+967774289731" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">
                    +967 774 289 731
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-reverse space-x-3">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-mail-line text-[#8ca4c4]" aria-hidden="true"></i>
                </div>
                <a href="mailto:info@himfcs.com" className="text-[#d6dde8] text-sm hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded">
                  info@himfcs.com
                </a>
              </div>
            </div>
          </address>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#d6dde8] text-sm" suppressHydrationWarning={true}>
              {currentYear} شركة أفق العالمية للخدمات الاستشارية. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center space-x-reverse space-x-6" role="list" aria-label="روابط وسائل التواصل الاجتماعي">
              <a 
                href="https://www.facebook.com/himfcs" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="تابعنا على فيسبوك"
              >
                <i className="ri-facebook-fill text-white" aria-hidden="true"></i>
              </a>
              <a 
                href="https://x.com/himfcs14999" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="تابعنا على تويتر"
              >
                <i className="ri-twitter-fill text-white" aria-hidden="true"></i>
              </a>
              <a 
                href="https://www.linkedin.com/in/شركة-أفق-العالمية-6060b42b7" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="تابعنا على لينكد إن"
              >
                <i className="ri-linkedin-fill text-white" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
