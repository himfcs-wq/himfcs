
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Head from 'next/head';

const services = [
  {
    id: 1,
    title: 'الخدمات الاستشارية المتعلقة بالجوانب المالية لوائح وانظمة',
    shortTitle: 'الاستشارات المالية',
    description: 'نقدم خدمات شاملة في التخطيط المالي وإدارة الاستثمارات وتحليل المخاطر المالية',
    icon: 'ri-line-chart-line',
    color: 'from-blue-600 to-blue-800',
    image: 'https://readdy.ai/api/search-image?query=Financial%20consulting%20services%2C%20financial%20planning%20and%20analysis%2C%20investment%20management%2C%20professional%20financial%20advisor%20with%20client%2C%20modern%20office%20environment&width=600&height=300&seq=financial-consulting&orientation=landscape',
    features: [
      'إعداد الأنظمة واللوائح المالية والمحاسبية',
      'الحوكمة والاستدامة',
      'إعداد لوائح وإجراءات التقارير المالية',
      'إعداد لوائح وسياسات وإجراءات الرقابة الداخلية',
      'إعداد لوائح وإجراءات محاسبة التكاليف',
      'إعداد لوائح وإجراءات المشتريات والعقود',
      'إعداد لوائح وإجراءات المخازن والمستودعات',
      'المحاسبة في المنظمات غير الربحية',
      'مراجعة وتدقيق الحسابات'
    ]
  },
  {
    id: 2,
    title: 'تحليل وتقييم الاداء المالي',
    shortTitle: 'تحليل الأداء المالي',
    description: 'خدمات متخصصة في التخطيط المالي وإعداد الموازنات ودراسات الجدوى وتحليل الأداء المالي',
    icon: 'ri-bar-chart-line',
    color: 'from-green-600 to-green-800',
    image: 'https://readdy.ai/api/search-image?query=Financial%20analysis%20and%20performance%20evaluation%2C%20budget%20planning%2C%20feasibility%20studies%2C%20financial%20reports%20and%20charts%2C%20professional%20financial%20consulting&width=600&height=300&seq=admin-consulting&orientation=landscape',
    features: [
      'التخطيط المالي واعداد الموازنات التقديرية والاستثمارية',
      'دراسات الجدوى',
      'تحليل وتقويم الأداء المالي والمحاسبي'
    ]
  },
  {
    id: 3,
    title: 'الخدمات الاستشارية المتعلقة بالجوانب الإدارية',
    shortTitle: 'الاستشارات الإدارية',
    description: 'خدمات متخصصة في تطوير الهياكل التنظيمية وتحسين العمليات الإدارية وقياس الأداء المؤسسي',
    icon: 'ri-settings-2-line',
    color: 'from-purple-600 to-purple-800',
    image: 'https://readdy.ai/api/search-image?query=Strategic%20business%20planning%2C%20long-term%20planning%20and%20strategy%20development%2C%20market%20analysis%2C%20business%20strategy%20meeting%2C%20professional%20consultants&width=600&height=300&seq=strategic-planning&orientation=landscape',
    features: [
      'إعداد النظام الداخلي (الأساسي) للإدارة العليا',
      'إعداد الهياكل الادارية والتنظيمية',
      'قياس وتطوير الأداء المؤسسي',
      'تطبيق إدارة الجودة الشاملة',
      'إعادة هندسة العمليات الإدارية Business Process Re-engineering',
      'تحليل وقياس الإنتاجية ووضع استراتيجيات تطويرها',
      'تحليل وقياس تكلفة التشغيل ووضع الاستراتيجيات لتخفيضها',
      'تحليل واعداد الهياكل التنظيمية',
      'إعداد الأدلة التنظيمية',
      'تبسيط الإجراءات الإدارية',
      'إعداد دليل السياسات والإجراءات لكل إدارة'
    ]
  },
  {
    id: 4,
    title: 'التخطيط الاستراتيجي',
    shortTitle: 'التخطيط الاستراتيجي',
    description: 'مساعدة الشركات في النمو والتوسع ودخول أسواق جديدة وتطوير المنتجات والخدمات',
    icon: 'ri-compass-3-line',
    color: 'from-orange-600 to-orange-800',
    image: 'https://readdy.ai/api/search-image?query=Business%20development%20and%20growth%2C%20startup%20expansion%2C%20new%20market%20entry%2C%20business%20growth%20strategies%2C%20entrepreneurial%20success&width=600&height=300&seq=business-development&orientation=landscape',
    features: [
      'إعداد استراتيجية المنشأة',
      'تقييم الاستراتيجيات الحالية',
      'إعداد استراتيجيات جديدة',
      'إعداد الخطط والبرامج التشغيلية',
      'تأسيس الخطة التشغيلية',
      'دراسة وتطوير الخطط الموضوعة'
    ]
  },
  {
    id: 5,
    title: 'الخدمات الاستشارية المتعلقة بالموارد البشرية',
    shortTitle: 'الموارد البشرية',
    description: 'برامج تدريبية متخصصة لتطوير قدرات الموظفين والقيادات في مختلف المجالات',
    icon: 'ri-team-line',
    color: 'from-teal-600 to-teal-800',
    image: 'https://readdy.ai/api/search-image?query=Professional%20training%20and%20development%2C%20corporate%20education%20programs%2C%20skill%20building%20workshops%2C%20business%20training%20session%2C%20professional%20development&width=600&height=300&seq=training-development&orientation=landscape',
    features: [
      'تحليل القوى العاملة',
      'وضع الخطط للموارد البشرية',
      'وضع استراتيجيات وخطط الإحلال',
      'وضع خطط المسارات الوظيفية',
      'إعداد خطط التنمية الوظيفية',
      'تحليل وتقييم وتصنيف الوظائف',
      'إعداد نظم الرواتب والمكافئات والحوافز',
      'دراسة وتحليل وتطوير نظم وأساليب تقييم الأداء الوظيفي',
      'إعداد نظم ولوائح إدارة وتنمية الموارد البشرية',
      'تحديد الاحتياجات التدريبية',
      'إعداد لوائح وسياسات وإجراءات التدريب',
      'إعداد إجراءات ونماذج عمليات الموارد البشرية'
    ]
  }
];

export default function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    // Animate cards appearing one by one
    services.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards(prev => [...prev, index]);
      }, index * 200);
    });
  }, []);

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <>
      <Head>
        {/* Services Page Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://himfcs.com/services#webpage",
              "url": "https://himfcs.com/services",
              "name": "خدماتنا المتخصصة - شركة أفق العالمية",
              "description": "نقدم مجموعة شاملة من الخدمات الاستشارية المصممة خصيصاً لتلبية احتياجاتك المالية والإدارية",
              "isPartOf": {
                "@id": "https://himfcs.com/#website"
              },
              "about": {
                "@id": "https://himfcs.com/#organization"
              },
              "inLanguage": "ar",
              "datePublished": "2024-01-01",
              "dateModified": new Date().toISOString().split('T')[0],
              "author": {
                "@id": "https://himfcs.com/#organization"
              },
              "publisher": {
                "@id": "https://himfcs.com/#organization"
              }
            }, null, 2)
          }}
        />

        {/* FAQ Schema for Services */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "ما هي الخدمات التي تقدمها شركة أفق العالمية؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "نقدم خدمات شاملة في الاستشارات المالية والإدارية، التخطيط الاستراتيجي، تحليل الأداء المالي، والموارد البشرية"
                  }
                },
                {
                  "@type": "Question",
                  "name": "هل تقدمون استشارة مجانية؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "نعم، نقدم استشارة مجانية أولى لجميع عملائنا لفهم احتياجاتهم وتقديم أفضل الحلول"
                  }
                },
                {
                  "@type": "Question",
                  "name": "كيف تعملون مع العملاء؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "نتبع منهجية عمل من 4 خطوات: الاستشارة الأولى، التحليل والتقييم، وضع الخطة، والتنفيذ والمتابعة"
                  }
                }
              ]
            }, null, 2)
          }}
        />

        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "الرئيسية",
                  "item": "https://himfcs.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "خدماتنا",
                  "item": "https://himfcs.com/services"
                }
              ]
            }, null, 2)
          }}
        />
      </Head>

      <div className="min-h-screen">
        <Header />

        {/* Hero Section with animated elements */}
        <section
          className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-cover bg-center relative overflow-hidden"
          style={{
            backgroundImage: `url(https://readdy.ai/api/search-image?query=Professional%20business%20services%20presentation%2C%20consulting%20services%20overview%2C%20modern%20business%20environment%2C%20comprehensive%20business%20solutions&width=1200&height=600&seq=services-hero&orientation=landscape)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>

          {/* Animated background shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-1/3 right-20 w-24 h-24 bg-white/5 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 animate-fade-in-up">
              خدماتنا المتخصصة
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#d6dde8] max-w-3xl mx-auto leading-relaxed px-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              نقدم مجموعة شاملة من الخدمات الاستشارية المصممة خصيصاً لتلبية احتياجاتك
            </p>
          </div>
        </section>

        {/* Services Overview with staggered animations */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* Services Summary Cards with hover effects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className={`bg-gradient-to-br ${service.color} rounded-xl p-4 sm:p-6 text-white hover:shadow-2xl transition-all duration-500 cursor-pointer group transform hover:scale-105 ${visibleCards.includes(index) ? 'animate-fade-in-up opacity-100' : 'opacity-0'}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="flex items-center mb-3 sm:mb-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center mr-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      <i className={`${service.icon} text-lg sm:text-xl transition-transform duration-300 ${hoveredCard === service.id ? 'animate-pulse' : ''}`}></i>
                    </div>
                    <h3 className="font-bold text-sm sm:text-base transition-all duration-300 group-hover:text-yellow-200">{service.shortTitle}</h3>
                  </div>
                  <p className="text-xs sm:text-sm opacity-90 leading-relaxed transition-all duration-300 group-hover:opacity-100">{service.description}</p>

                  {/* Animated progress bar on hover */}
                  <div className={`mt-4 h-1 bg-white/20 rounded-full overflow-hidden transition-all duration-300 ${hoveredCard === service.id ? 'opacity-100' : 'opacity-0'}`}>
                    <div className={`h-full bg-white/60 rounded-full transition-all duration-1000 ${hoveredCard === service.id ? 'w-full' : 'w-0'}`}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Services with enhanced animations */}
            <div className="space-y-4 sm:space-y-6">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-white border border-gray-100 rounded-xl sm:rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group animate-fade-in-up"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  {/* Service Header with hover effects */}
                  <div
                    className="p-4 sm:p-6 cursor-pointer relative overflow-hidden"
                    onClick={() => toggleService(service.id)}
                  >
                    {/* Animated background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f8fafc] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center space-x-reverse space-x-3 sm:space-x-4 flex-1">
                        <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                          <i className={`${service.icon} text-white text-lg sm:text-2xl transition-transform duration-300 ${expandedService === service.id ? 'animate-bounce' : ''}`}></i>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1c4c84] mb-1 sm:mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-[#8199bc]">
                            {service.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#8199bc] leading-relaxed line-clamp-2 transition-colors duration-300 group-hover:text-[#1c4c84]">
                            {service.description}
                          </p>
                        </div>
                      </div>
                      <div className="ml-3 sm:ml-4 flex-shrink-0">
                        <i className={`ri-arrow-${expandedService === service.id ? 'up' : 'down'}-line text-xl sm:text-2xl text-[#8199bc] transition-all duration-500 group-hover:text-[#1c4c84] ${expandedService === service.id ? 'rotate-180' : 'rotate-0'}`}></i>
                      </div>
                    </div>
                  </div>

                  {/* Service Details with smooth expand animation */}
                  <div className={`overflow-hidden transition-all duration-700 ease-in-out ${expandedService === service.id ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-gray-50">
                      {/* Service Image with parallax effect */}
                      <div
                        className="w-full h-48 sm:h-64 lg:h-80 rounded-lg mt-4 sm:mt-6 mb-4 sm:mb-6 bg-cover bg-center overflow-hidden group/image"
                        style={{ backgroundImage: `url(${service.image})` }}
                      >
                        <div className="w-full h-full bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-500"></div>
                      </div>

                      {/* Features List with staggered animation */}
                      <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                        <h4 className="font-bold text-[#1c4c84] text-base sm:text-lg mb-3 sm:mb-4 animate-fade-in-right">ما نقدمه لك:</h4>
                        <div className="grid grid-cols-1 gap-2 sm:gap-3">
                          {service.features.map((feature, featureIndex) => (
                            <div
                              key={featureIndex}
                              className="flex items-start space-x-reverse space-x-3 animate-fade-in-right"
                              style={{ animationDelay: `${featureIndex * 0.1}s` }}
                            >
                              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#8ca4c4] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 hover:scale-110 hover:bg-[#1c4c84]">
                                <i className="ri-check-line text-white text-xs sm:text-sm"></i>
                              </div>
                              <span className="text-sm sm:text-base text-[#8199bc] leading-relaxed transition-colors duration-300 hover:text-[#1c4c84]">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA Buttons with enhanced hover effects */}
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <Link
                          href="/contact"
                          className={`bg-gradient-to-r ${service.color} text-white px-6 py-3 rounded-full font-semibold hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-500 whitespace-nowrap cursor-pointer text-center text-sm sm:text-base group/button relative overflow-hidden`}
                        >
                          <span className="relative z-10">اطلب الخدمة الآن</span>
                          <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover/button:scale-x-100 transition-transform duration-500 origin-left"></div>
                        </Link>
                        <button
                          onClick={() => toggleService(service.id)}
                          className="border-2 border-gray-200 text-[#8199bc] px-6 py-3 rounded-full font-semibold hover:bg-gray-50 hover:border-[#8199bc] hover:scale-105 transition-all duration-500 whitespace-nowrap text-sm sm:text-base"
                        >
                          إغلاق التفاصيل
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section with enhanced animations */}
        <section className="py-12 sm:py-20 bg-[#d6dde8]/30 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#1c4c84] mb-4 sm:mb-6 animate-fade-in-up">
                كيف نعمل معك؟
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed px-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                منهجية عمل منظمة تضمن تقديم أفضل الحلول وتحقيق النتائج المطلوبة
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {[{
                step: '01',
                title: 'الاستشارة الأولى',
                description: 'نتعرف على احتياجاتك وأهدافك من خلال جلسة استشارية مجانية',
                icon: 'ri-chat-1-line'
              }, {
                step: '02',
                title: 'التحليل والتقييم',
                description: 'نقوم بتحليل وضعك الحالي وتحديد التحديات والفرص المتاحة',
                icon: 'ri-search-line'
              }, {
                step: '03',
                title: 'وضع الخطة',
                description: 'نطور خطة عمل مخصصة تتناسب مع احتياجاتك وإمكانياتك',
                icon: 'ri-file-list-3-line'
              }, {
                step: '04',
                title: 'التنفيذ والمتابعة',
                description: 'نساعدك في تنفيذ الخطة ونتابع التقدم لضمان تحقيق الأهداف',
                icon: 'ri-check-double-line'
              }].map((process, index) => (
                <div
                  key={index}
                  className="text-center group relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Connecting line for desktop */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-[#8199bc] to-transparent transform translate-x-4"></div>
                  )}

                  {/* Animated circle */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/20 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>
                    <i className={`${process.icon} text-white text-xl sm:text-2xl relative z-10 transition-transform duration-300 group-hover:scale-110`}></i>
                  </div>

                  {/* Step number with pulse animation */}
                  <div className="text-xl sm:text-2xl font-bold text-[#8ca4c4] mb-2 transition-all duration-300 group-hover:text-[#1c4c84] group-hover:scale-110">
                    {process.step}
                  </div>

                  <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#1c4c84] mb-3 sm:mb-4 transition-colors duration-300 group-hover:text-[#8199bc]">
                    {process.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#8199bc] leading-relaxed px-2 transition-all duration-300 group-hover:text-[#1c4c84] group-hover:scale-105">
                    {process.description}
                  </p>

                  {/* Animated background on hover */}
                  <div className="absolute inset-0 bg-white/50 rounded-2xl transform scale-0 group-hover:scale-100 transition-transform duration-500 -z-10"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section with parallax effect */}
        <section
          className="py-12 sm:py-20 bg-cover bg-center bg-fixed relative overflow-hidden"
          style={{
            backgroundImage: `url(https://readdy.ai/api/search-image?query=Ready%20to%20get%20started%20with%20professional%20consulting%20services%2C%20business%20partnership%20and%20collaboration%2C%20consultation%20booking&width=1200&height=400&seq=services-cta&orientation=landscape)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>

          {/* Floating elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-20 w-6 h-6 bg-white/20 rounded-full animate-float"></div>
            <div className="absolute bottom-32 right-32 w-4 h-4 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute top-40 right-20 w-8 h-8 bg-white/15 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 animate-fade-in-up">
              مستعد لبدء مشروعك القادم؟
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#d6dde8] mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              احجز استشارة مجانية معنا اليوم واكتشف كيف يمكننا مساعدتك في تحقيق أهدافك
            </p>
            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#8ca4c4] to-[#8199bc] text-white px-8 py-3 sm:px-10 sm:py-4 rounded-full text-base sm:text-lg lg:text-xl font-bold hover:shadow-2xl transform hover:scale-110 hover:-translate-y-2 transition-all duration-500 whitespace-nowrap cursor-pointer inline-block group relative overflow-hidden animate-fade-in-up"
              style={{ animationDelay: '0.6s' }}
            >
              <span className="relative z-10">احجز استشارة مجانية</span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
            </Link>
          </div>
        </section>

        <Footer />

        {/* Custom CSS for animations */}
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

          @keyframes fade-in-right {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }

          .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
          }

          .animate-fade-in-right {
            animation: fade-in-right 0.6s ease-out forwards;
          }

          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </div>
    </>
  );
}
