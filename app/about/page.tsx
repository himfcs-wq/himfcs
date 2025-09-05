
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import LazyImage from '../../components/LazyImage';
import { useState, useEffect } from 'react';

// Animation hook for scroll-triggered animations
const useScrollAnimation = () => {
  const [visibleElements, setVisibleElements] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleElements(prev => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return visibleElements;
};

export default function About() {
  const visibleElements = useScrollAnimation();

  const isVisible = (index: number) => visibleElements.includes(index);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section with optimized loading */}
      <section 
        className="pt-32 pb-20 relative overflow-hidden"
        data-animate
        data-index="0"
      >
        <LazyImage
          src="https://readdy.ai/api/search-image?query=Professional%20business%20team%20in%20Yemen%2C%20modern%20office%20environment%2C%20about%20us%20company%20presentation%2C%20corporate%20leadership%20and%20expertise%2C%20clean%20business%20aesthetic&width=1200&height=600&seq=about-hero&orientation=landscape"
          alt="About Afaq Global - Professional business team"
          className="absolute inset-0 w-full h-full object-cover"
          priority={true}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>
        <div className={`relative max-w-7xl mx-auto px-4 text-center transition-all duration-1000 ${
          isVisible(0) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            من نحن
          </h1>
          <p className="text-xl text-[#d6dde8] max-w-3xl mx-auto leading-relaxed">
            شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن
          </p>
        </div>
      </section>

      {/* Company Story with enhanced animations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div 
              data-animate
              data-index="1"
              className={`transition-all duration-1000 delay-200 ${
                isVisible(1) ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <h2 className="text-4xl font-bold text-[#1c4c84] mb-6">
                نظرة عامة عن شركة
              </h2>
              <p className="text-[#8199bc] text-lg leading-relaxed mb-6">
                تسعى شركة أفق العالمية للخدمات الاستشارية المالية والإدارية إلى تحقيق رؤية طموحة تتمثل في أن تصبح المستشار الموثوق والرائد على المستوى المحلي والإقليمي. تعكس رسالتها التزامها بتقديم خدمات استشارية عالية الجودة وقيمة مضافة، مع التركيز على تقديم حلول مبتكرة لمشاكل الأعمال.

تعتمد شركة أفق على مجموعة من الخبراء والاستشاريين الأكفاء، الذين يعملون بجد لمساعدة العملاء في تحقيق أهدافهم الاستراتيجية والتنمية المستدامة.

تتمسك شركة أفق العالمية بمجموعة من القيم الأساسية التي تشمل الدقة والمصداقية والشفافية، مما يضمن تحقيق الإنجاز والشراكة المستدامة. كما أنها تقدر التميز والإبداع في كافة جوانب خدماتها، مما يجعلها الخيار الأمثل للشركات التي تبحث عن استشارات فعالة ومتميزة.
              </p>
              <p className="text-[#8199bc] text-lg leading-relaxed mb-8">
                تعتمد شركة أفق على مجموعة من الخبراء والاستشاريين الأكفاء، الذين يعملون بجد لمساعدة العملاء في تحقيق أهدافهم الاستراتيجية والتنمية المستدامة.
              </p>
              <Link 
                href="/contact" 
                className="bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
              >
                تواصل معنا
              </Link>
            </div>
            <div 
              data-animate
              data-index="2"
              className={`transition-all duration-1000 delay-400 ${
                isVisible(2) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <LazyImage
                src="https://readdy.ai/api/search-image?query=Modern%20business%20office%20in%20Yemen%2C%20professional%20consulting%20environment%2C%20team%20collaboration%20and%20expertise%2C%20corporate%20success%20story%2C%20clean%20office%20design&width=600&height=400&seq=about-story&orientation=landscape"
                alt="Modern business office environment"
                className="h-96 rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values with staggered animations */}
      <section className="py-20 bg-[#d6dde8]/30">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            className="text-center mb-16"
            data-animate
            data-index="3"
          >
            <h2 className={`text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6 transition-all duration-1000 ${
              isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              رؤيتنا ورسالتنا وقيمنا
            </h2>
            <p className={`text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
              isVisible(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              نحن ملتزمون بتقديم أفضل الخدمات الاستشارية وفقاً لأعلى المعايير المهنية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'رؤيتنا',
                icon: 'ri-eye-line',
                description: 'أن تصبح شركة أفق الاستشارية المستشار الموثوق والرائدة على المستوى المحلي و الإقليمي.',
                image: 'https://readdy.ai/api/search-image?query=Business%20vision%20and%20future%20planning%2C%20strategic%20outlook%2C%20professional%20consulting%20vision%2C%20modern%20business%20environment%2C%20forward-thinking%20concepts&width=400&height=250&seq=vision&orientation=landscape'
              },
              {
                title: 'رسالتنا',
                icon: 'ri-target-line',
                description: 'الرسالة: تسعى شركة أفق العالمية للاستشارات لتقديم خدمات استشارية ذات جودة عاليه و قيمه مضافة وتقديم حلول لمشاكل الأعمال تساعد عملائنا في تحقيق أهدافهم الإستراتيجية والتنمية المستدامة من خلال مجموعه من الخبراء والاستشاريين الأكفاء.',
                image: 'https://readdy.ai/api/search-image?query=Business%20mission%20and%20purpose%2C%20target%20achievement%2C%20professional%20consulting%20mission%2C%20client-focused%20services%2C%20goal%20achievement&width=400&height=250&seq=mission&orientation=landscape'
              },
              {
                title: 'قيمنا',
                icon: 'ri-heart-line',
                description: 'الدقة - المصداقية - الشفافية - الإنجاز - الشراكة المستدامة – التميز والإبداع.',
                image: 'https://readdy.ai/api/search-image?query=Business%20values%20and%20principles%2C%20integrity%20and%20trust%2C%20professional%20ethics%2C%20team%20collaboration%2C%20corporate%20values&width=400&height=250&seq=values&orientation=landscape'
              }
            ].map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 group transform ${
                  isVisible(4 + index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                data-animate
                data-index={4 + index}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <LazyImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 rounded-lg mb-6"
                />
                <div className="w-16 h-16 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${item.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-2xl font-bold text-[#1c4c84] mb-6">{item.title}</h3>
                <p className="text-[#8199bc] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us with enhanced animations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div 
            className="text-center mb-16"
            data-animate
            data-index="7"
          >
            <h2 className={`text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6 transition-all duration-1000 ${
              isVisible(7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              لماذا تختارنا؟
            </h2>
            <p className={`text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-200 ${
              isVisible(7) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              نمتلك المقومات والخبرات التي تجعلنا الخيار الأمثل لخدماتك الاستشارية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'خبرة واسعة',
                description: 'أكثر من 10 سنوات من الخبرة في المجالات المالية والإدارية',
                icon: 'ri-medal-line',
                number: '10+'
              },
              {
                title: 'عملاء راضون',
                description: 'نسبة رضا العملاء تتجاوز 95% عن الخدمات المقدمة',
                icon: 'ri-user-smile-line',
                number: '95%'
              },
              {
                title: 'مشاريع ناجحة',
                description: 'أكثر من 200 مشروع ناجح في مختلف القطاعات',
                icon: 'ri-briefcase-line',
                number: '200+'
              },
              {
                title: 'خبراء متخصصون',
                description: 'فريق من 15 خبير متخصص في مختلف المجالات',
                icon: 'ri-team-line',
                number: '15'
              }
            ].map((reason, index) => (
              <div 
                key={index} 
                className={`text-center group transition-all duration-1000 ${
                  isVisible(8 + index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                data-animate
                data-index={8 + index}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${reason.icon} text-white text-2xl`}></i>
                </div>
                <div className="text-4xl font-bold text-[#1c4c84] mb-2">{reason.number}</div>
                <h3 className="text-xl font-bold text-[#1c4c84] mb-4">{reason.title}</h3>
                <p className="text-[#8199bc] leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with parallax effect */}
      <section 
        className="py-20 relative overflow-hidden"
        data-animate
        data-index="12"
      >
        <LazyImage
          src="https://readdy.ai/api/search-image?query=Professional%20business%20consultation%20call%20to%20action%2C%20ready%20to%20start%20working%20together%2C%20business%20partnership%2C%20Yemen%20office%20environment&width=1200&height=400&seq=about-cta&orientation=landscape"
          alt="Ready to start working together"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>
        <div className={`relative max-w-7xl mx-auto px-4 text-center transition-all duration-1000 ${
          isVisible(12) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            مستعدون لبدء العمل معاً؟
          </h2>
          <p className="text-xl text-[#d6dde8] mb-8 max-w-3xl mx-auto leading-relaxed">
            تواصل معنا اليوم واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك وتطوير أعمالك
          </p>
          <Link 
            href="/contact" 
            className="bg-gradient-to-r from-[#8ca4c4] to-[#8199bc] text-white px-10 py-4 rounded-full text-xl font-bold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer inline-block"
          >
            احجز استشارة الآن
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
