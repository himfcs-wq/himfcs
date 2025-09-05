'use client';

import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted cookies
    const hasAccepted = localStorage.getItem('cookieConsent');
    if (!hasAccepted) {
      // Delay showing the banner for better UX
      const timer = setTimeout(() => {
        setShowBanner(true);
        setIsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
    setTimeout(() => setShowBanner(false), 300);
  };

  if (!showBanner) return null;

  return (
    <div 
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-description"
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-[#d6dde8] shadow-2xl">
        <div className="max-w-7xl mx-auto p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex-1">
              <h3 id="cookie-banner-title" className="text-lg font-bold text-[#1c4c84] mb-2">
                <i className="ri-shield-check-line ml-2" aria-hidden="true"></i>
                نحن نستخدم ملفات تعريف الارتباط
              </h3>
              <p id="cookie-banner-description" className="text-[#8199bc] text-sm leading-relaxed">
                نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا وتقديم خدمات مخصصة. 
                بالمتابعة، فإنك توافق على استخدام هذه الملفات وفقاً لسياسة الخصوصية الخاصة بنا.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={handleDecline}
                className="px-6 py-2 text-[#8199bc] border border-[#d6dde8] rounded-full hover:bg-[#d6dde8]/20 transition-all duration-300 whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8199bc] text-sm font-medium"
                aria-label="رفض ملفات تعريف الارتباط"
              >
                <i className="ri-close-line ml-1" aria-hidden="true"></i>
                رفض
              </button>
              <button
                onClick={handleAccept}
                className="px-6 py-2 bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 text-sm font-medium"
                aria-label="قبول ملفات تعريف الارتباط"
              >
                <i className="ri-check-line ml-1" aria-hidden="true"></i>
                قبول جميع ملفات تعريف الارتباط
              </button>
            </div>
          </div>

          {/* Additional info link */}
          <div className="mt-3 pt-3 border-t border-[#d6dde8]/30">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#8199bc]">
              <span>للمزيد من المعلومات:</span>
              <a 
                href="/privacy-policy" 
                className="hover:text-[#1c4c84] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8199bc] rounded px-1"
              >
                <i className="ri-file-text-line ml-1" aria-hidden="true"></i>
                سياسة الخصوصية
              </a>
              <a 
                href="/cookie-policy" 
                className="hover:text-[#1c4c84] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8199bc] rounded px-1"
              >
                <i className="ri-information-line ml-1" aria-hidden="true"></i>
                سياسة ملفات تعريف الارتباط
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}