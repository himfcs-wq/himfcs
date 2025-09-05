'use client';

import Link from 'next/link';

const services = [
  {
    title: 'الاستشارات المالية',
    description: 'تخطيط مالي شامل، تحليل الاستثمارات، وإدارة المخاطر المالية',
    icon: 'ri-line-chart-line',
    image: 'https://readdy.ai/api/search-image?query=Financial%20consulting%20and%20analysis%2C%20charts%20and%20graphs%2C%20professional%20financial%20advisor%20meeting%20with%20client%2C%20clean%20modern%20office%2C%20financial%20planning%20documents&width=600&height=300&seq=service1&orientation=landscape'
  },
  {
    title: 'الاستشارات الإدارية',
    description: 'تطوير العمليات، تحسين الإنتاجية، وإدارة الموارد البشرية',
    icon: 'ri-settings-2-line',
    image: 'https://readdy.ai/api/search-image?query=Administrative%20consulting%20and%20management%2C%20business%20process%20improvement%2C%20team%20management%20meeting%2C%20professional%20office%20environment%2C%20organizational%20development&width=600&height=300&seq=service2&orientation=landscape'
  },
  {
    title: 'التخطيط الاستراتيجي',
    description: 'وضع الخطط طويلة المدى، تحليل السوق، وتطوير الاستراتيجيات',
    icon: 'ri-compass-3-line',
    image: 'https://readdy.ai/api/search-image?query=Strategic%20business%20planning%2C%20market%20analysis%2C%20business%20strategy%20meeting%2C%20professional%20consultants%20presenting%20plans%2C%20modern%20conference%20room&width=600&height=300&seq=service3&orientation=landscape'
  },
  {
    title: 'تطوير الأعمال',
    description: 'نمو الشركات، دخول أسواق جديدة، وتطوير المنتجات والخدمات',
    icon: 'ri-rocket-line',
    image: 'https://readdy.ai/api/search-image?query=Business%20development%20and%20growth%2C%20startup%20and%20expansion%2C%20business%20rocket%20launch%20concept%2C%20modern%20entrepreneurial%20environment%2C%20success%20and%20achievement&width=600&height=300&seq=service4&orientation=landscape'
  }
];

export default function ServicesPreview() {
  return (
    <section className="py-20 bg-white" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 id="services-heading" className="text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6">
            خدماتنا المتخصصة
          </h2>
          <p className="text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed">
            نقدم مجموعة شاملة من الخدمات الاستشارية المصممة خصيصاً لتلبية احتياجاتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <article key={index} className="bg-gradient-to-br from-[#d6dde8]/20 to-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group">
              <div 
                className="w-full h-48 rounded-lg mb-6 bg-cover bg-center"
                style={{ backgroundImage: `url(${service.image})` }}
                role="img"
                aria-label={`صورة توضيحية لخدمة ${service.title}`}
              ></div>
              <div className="flex items-center space-x-reverse space-x-4 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className={`${service.icon} text-white text-xl`} aria-hidden="true"></i>
                </div>
                <h3 className="text-2xl font-bold text-[#1c4c84]">{service.title}</h3>
              </div>
              <p className="text-[#8199bc] leading-relaxed mb-6">{service.description}</p>
              <Link 
                href="/services" 
                className="inline-flex items-center text-[#1c4c84] font-semibold hover:text-[#8199bc] transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84] rounded px-2 py-1"
                aria-label={`اعرف المزيد عن ${service.title}`}
              >
                اعرف المزيد
                <i className="ri-arrow-left-line mr-2" aria-hidden="true"></i>
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/services" 
            className="bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            aria-label="استكشف جميع خدماتنا الاستشارية"
          >
            استكشف جميع الخدمات
          </Link>
        </div>
      </div>
    </section>
  );
}