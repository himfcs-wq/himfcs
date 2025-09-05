'use client';

import Link from 'next/link';

export default function CTASection() {
  return (
    <section 
      className="py-20 bg-cover bg-center relative"
      style={{
        backgroundImage: `url(https://readdy.ai/api/search-image?query=Professional%20business%20consultation%20call%20to%20action%2C%20modern%20office%20environment%2C%20financial%20success%20and%20growth%2C%20Yemen%20business%20setting%2C%20clean%20professional%20aesthetic&width=1200&height=400&seq=cta&orientation=landscape)`
      }}
      aria-labelledby="cta-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>
      <div className="relative max-w-7xl mx-auto px-4 text-center">
        <h2 id="cta-heading" className="text-4xl md:text-5xl font-bold text-white mb-6">
          ابدأ رحلتك نحو النجاح اليوم
        </h2>
        <p className="text-xl text-[#d6dde8] mb-8 max-w-3xl mx-auto leading-relaxed">
          احجز استشارة مجانية مع خبرائنا واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك المالية والإدارية
        </p>
        <Link 
          href="/contact" 
          className="bg-gradient-to-r from-[#8ca4c4] to-[#8199bc] text-white px-10 py-4 rounded-full text-xl font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1c4c84]"
          aria-label="احجز استشارة مجانية مع خبراء شركة أفق العالمية"
        >
          احجز استشارة مجانية الآن
        </Link>
      </div>
    </section>
  );
}