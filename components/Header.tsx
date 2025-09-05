
'use client';

import Link from 'next/link';
import { useState, useCallback, useMemo } from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const navItems = useMemo(() => [
    { href: '/', label: 'الرئيسية', icon: 'ri-home-line' },
    { href: '/about', label: 'من نحن', icon: 'ri-information-line' },
    { href: '/services', label: 'خدماتنا', icon: 'ri-service-line' },
    { href: '/blog', label: 'المدونة', icon: 'ri-article-line' },
    { href: '/contact', label: 'اتصل بنا', icon: 'ri-phone-line' }
  ], []);

  const isActiveLink = useCallback((href: string) => {
    return pathname === href;
  }, [pathname]);

  return (
    <header className="bg-white/95 backdrop-blur-md fixed top-0 left-0 right-0 z-50 shadow-sm" role="banner">
      <nav className="w-full px-4 py-4" role="navigation" aria-label="التنقل الرئيسي">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link 
            href="/" 
            className="flex items-center space-x-reverse space-x-3 focus:outline-none focus:ring-2 focus:ring-[#1c4c84] focus:ring-offset-2 rounded-lg p-1 transition-all duration-300 hover:scale-105" 
            aria-label="الصفحة الرئيسية - شركة أفق العالمية للخدمات الاستشارية المالية والإدارية"
          >
            <div className="w-12 h-12 flex items-center justify-center">
              <img 
                src="https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/ab51987355ee20d6ece3397281cb229e.png" 
                alt="شركة أفق العالمية" 
                className="w-12 h-12 object-contain"
                loading="eager"
                width="48"
                height="48"
              />
            </div>
            <div>
              <h1 className="text-[#1c4c84] font-bold text-lg">شركة أفق العالمية</h1>
              <p className="text-[#8199bc] text-xs">نحو آفاق جديدة في عالم الأعمال</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-reverse space-x-8">
            <Link href="/" className="text-[#1c4c84] hover:text-[#8199bc] transition-colors font-medium cursor-pointer">
              الرئيسية
            </Link>
            <Link href="/about" className="text-[#1c4c84] hover:text-[#8199bc] transition-colors font-medium cursor-pointer">
              من نحن
            </Link>
            <Link href="/services" className="text-[#1c4c84] hover:text-[#8199bc] transition-colors font-medium cursor-pointer">
              خدماتنا
            </Link>
            <Link href="/blog" className="text-[#1c4c84] hover:text-[#8199bc] transition-colors font-medium cursor-pointer">
              المدونة
            </Link>
            <Link href="/contact" className="text-[#1c4c84] hover:text-[#8199bc] transition-colors font-medium cursor-pointer">
              تواصل معنا
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden w-11 h-11 flex items-center justify-center text-[#1c4c84] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84] focus:ring-offset-2 rounded-lg bg-white/80 hover:bg-white/90 transition-all duration-300"
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "إغلاق القائمة الرئيسية" : "فتح القائمة الرئيسية"}
            type="button"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`} aria-hidden="true"></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className={`${isMenuOpen ? 'block' : 'hidden'} absolute top-full left-0 right-0 bg-[#1c4c84] border-t border-[#8199bc]/20 shadow-lg z-50`}>
            <div className="px-4 py-2 space-y-1">
              <Link href="/" className="block px-3 py-2 rounded-md text-white hover:bg-[#8199bc]/20 transition-colors cursor-pointer">
                الرئيسية
              </Link>
              <Link href="/about" className="block px-3 py-2 rounded-md text-white hover:bg-[#8199bc]/20 transition-colors cursor-pointer">
                من نحن
              </Link>
              <Link href="/services" className="block px-3 py-2 rounded-md text-white hover:bg-[#8199bc]/20 transition-colors cursor-pointer">
                خدماتنا
              </Link>
              <Link href="/blog" className="block px-3 py-2 rounded-md text-white hover:bg-[#8199bc]/20 transition-colors cursor-pointer">
                المدونة
              </Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md text-white hover:bg-[#8199bc]/20 transition-colors cursor-pointer">
                تواصل معنا
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </header>
  );
}