'use client';

import Link from 'next/link';

const features = [
  {
    icon: 'ri-trophy-line',
    title: 'خبرة متخصصة',
    description: 'فريق من الخبراء المحترفين في المجالات المالية والإدارية',
    image: 'https://readdy.ai/api/search-image?query=Professional%20business%20experts%20and%20consultants%20working%20together%2C%20expertise%20and%20experience%2C%20modern%20office%20environment%2C%20team%20collaboration%2C%20clean%20business%20aesthetic&width=400&height=250&seq=feature1&orientation=landscape'
  },
  {
    icon: 'ri-lightbulb-line',
    title: 'حلول مبتكرة',
    description: 'نقدم أحدث الحلول والتقنيات لتطوير أعمالك وتحسين الأداء',
    image: 'https://readdy.ai/api/search-image?query=Innovative%20business%20solutions%20and%20creative%20ideas%2C%20modern%20technology%20in%20business%2C%20lightbulb%20representing%20innovation%2C%20clean%20professional%20environment&width=400&height=250&seq=feature2&orientation=landscape'
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'دعم متواصل',
    description: 'نوفر دعماً مستمراً ومتابعة دورية لضمان تحقيق أهدافك',
    image: 'https://readdy.ai/api/search-image?query=Continuous%20customer%20support%20and%20service%2C%20professional%20client%20care%2C%20business%20consultation%20meeting%2C%20supportive%20environment%2C%20clean%20office%20setting&width=400&height=250&seq=feature3&orientation=landscape'
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-[#d6dde8]/30" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 id="features-heading" className="text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6">
            لماذا تختار شركة أفق العالمية؟
          </h2>
          <p className="text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed">
            نحن نقدم خدمات استشارية متكاملة تساعدك على تحقيق النجاح والتميز في عالم الأعمال
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <article key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div 
                className="w-full h-48 rounded-lg mb-6 bg-cover bg-center"
                style={{ backgroundImage: `url(${feature.image})` }}
                role="img"
                aria-label={`صورة توضيحية لـ ${feature.title}`}
              ></div>
              <div className="w-16 h-16 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className={`${feature.icon} text-white text-2xl`} aria-hidden="true"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#1c4c84] mb-4">{feature.title}</h3>
              <p className="text-[#8199bc] leading-relaxed">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}