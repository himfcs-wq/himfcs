
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import LazyImage from './LazyImage';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'نحو آفاق جديدة في عالم الأعمال',
    subtitle: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
    description: 'نقدم حلولاً استشارية متطورة تساعد شركتك على تحقيق النمو المستدام والتميز في السوق',
    image: 'https://readdy.ai/api/search-image?query=Modern%20corporate%20boardroom%20with%20glass%20tables%20and%20city%20skyline%20view%2C%20professional%20business%20environment%20with%20natural%20lighting%2C%20sleek%20contemporary%20design%20for%20financial%20consulting%20firm%2C%20clean%20minimalist%20aesthetic%20with%20warm%20tones&width=1200&height=800&seq=newhero1&orientation=landscape',
    ctaText: 'احجز استشارة مجانية',
    ctaLink: '/contact'
  },
  {
    id: 2,
    title: 'خبراء في الاستشارات المالية والإدارية',
    subtitle: 'فريق متخصص من الخبراء المحترفين',
    description: 'أكثر من 10 سنوات من الخبرة في تقديم الحلول المالية والإدارية المتقدمة للشركات والمؤسسات',
    image: 'https://readdy.ai/api/search-image?query=Professional%20business%20team%20analyzing%20financial%20data%20on%20multiple%20screens%2C%20modern%20office%20workspace%20with%20digital%20displays%20showing%20growth%20charts%2C%20collaborative%20consulting%20environment%20with%20sophisticated%20technology%20setup&width=1200&height=800&seq=newhero2&orientation=landscape',
    ctaText: 'تعرف على خدماتنا',
    ctaLink: '/services'
  },
  {
    id: 3,
    title: 'شريكك في النجاح والتطوير',
    subtitle: 'نساعدك في تحقيق أهدافك الاستراتيجية',
    description: 'من التخطيط الاستراتيجي إلى التنفيذ، نوفر لك الأدوات والخبرات اللازمة لتطوير أعمالك',
    image: 'https://readdy.ai/api/search-image?query=Successful%20business%20handshake%20in%20elegant%20office%20setting%20with%20panoramic%20windows%2C%20strategic%20partnership%20concept%20with%20professional%20executives%2C%20luxurious%20corporate%20atmosphere%20with%20golden%20hour%20lighting%20and%20modern%20architecture&width=1200&height=800&seq=newhero3&orientation=landscape',
    ctaText: 'من نحن',
    ctaLink: '/about'
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, currentSlide]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  const currentSlideData = slides[currentSlide];

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-110'
            }`}
          >
            <LazyImage
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              priority={index === 0}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/80 via-[#1c4c84]/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center lg:text-right">
        <div className="max-w-4xl mx-auto lg:mx-0">
          <div className={`transition-all duration-700 ease-out ${
            isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
          }`}>
            <h2 className="text-lg md:text-xl text-[#d6dde8] mb-4 font-medium animate-fade-in-up">
              {currentSlideData.subtitle}
            </h2>

            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up" 
                style={{ animationDelay: '0.2s' }}>
              {currentSlideData.title}
            </h1>

            <p className="text-lg md:text-xl text-[#d6dde8] mb-8 leading-relaxed max-w-3xl mx-auto lg:mx-0 animate-fade-in-up" 
               style={{ animationDelay: '0.4s' }}>
              {currentSlideData.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" 
                 style={{ animationDelay: '0.6s' }}>
              <Link
                href={currentSlideData.ctaLink}
                className="bg-gradient-to-r from-[#8ca4c4] to-[#8199bc] text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                {currentSlideData.ctaText}
              </Link>
              <Link
                href="/about"
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white/10 hover:border-white transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                اعرف المزيد
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-reverse space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`الانتقال إلى الشريحة ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-100 ease-linear"
          style={{ 
            width: isPaused ? '100%' : '0%',
            animation: !isPaused ? `progress 5000ms linear infinite` : 'none'
          }}
        />
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
