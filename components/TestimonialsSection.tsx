
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface Testimonial {
  id: string;
  client_name: string;
  client_company: string;
  client_position: string;
  testimonial: string;
  rating: number;
  created_at: string;
}

// Default testimonials data
const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    client_name: 'أحمد محمد الحكيمي',
    client_company: 'شركة الحكيمي للتجارة',
    client_position: 'المدير العام',
    testimonial: 'تعاملت مع شركة أفق العالمية في إعداد الخطة الاستراتيجية لشركتنا، وكانت النتائج ممتازة. فريق محترف وخبرة عالية في مجال الاستشارات المالية والإدارية.',
    rating: 5,
    created_at: '2024-01-15'
  },
  {
    id: '2',
    client_name: 'فاطمة علي المقطري',
    client_company: 'مؤسسة المقطري للاستثمار',
    client_position: 'مديرة الموارد البشرية',
    testimonial: 'خدمة استشارية متميزة في مجال تطوير الموارد البشرية. ساعدونا في وضع أنظمة إدارية حديثة ومتطورة تتماشى مع احتياجات السوق اليمني.',
    rating: 5,
    created_at: '2024-01-10'
  },
  {
    id: '3',
    client_name: 'محمد سالم الشرعبي',
    client_company: 'مجموعة الشرعبي التجارية',
    client_position: 'رئيس مجلس الإدارة',
    testimonial: 'أشكر فريق شركة أفق العالمية على الدعم المتميز في إعادة هيكلة الشركة مالياً وإدارياً. النتائج فاقت توقعاتنا والتحسن واضح في الأداء.',
    rating: 5,
    created_at: '2024-01-05'
  },
  {
    id: '4',
    client_name: 'سارة أحمد الخالدي',
    client_company: 'شركة الخالدي للاستيراد والتصدير',
    client_position: 'مديرة العمليات',
    testimonial: 'استشارة مالية احترافية ساعدتنا في تحسين السيولة النقدية وإدارة المخاطر المالية. فريق متخصص وملتزم بالمواعيد والجودة.',
    rating: 5,
    created_at: '2024-01-01'
  },
  {
    id: '5',
    client_name: 'عبدالله يحيى الصالحي',
    client_company: 'مؤسسة الصالحي للمقاولات',
    client_position: 'المدير المالي',
    testimonial: 'خدمات تخطيط استراتيجي ممتازة. ساعدونا في وضع رؤية واضحة للمستقبل وخطة عمل محكمة لتحقيق أهدافنا التوسعية.',
    rating: 5,
    created_at: '2023-12-28'
  }
];

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(defaultTestimonials);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isUsingDatabase, setIsUsingDatabase] = useState(false);

  useEffect(() => {
    loadTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const loadTestimonials = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('active', true)
        .order('created_at', { ascending: false });

      if (error) {
        // Table doesn't exist or other error - use default testimonials
        console.info('Using default testimonials data. To use database testimonials, create the testimonials table first.');
        setTestimonials(defaultTestimonials);
        setIsUsingDatabase(false);
      } else if (data && data.length > 0) {
        // Successfully loaded from database
        setTestimonials(data);
        setIsUsingDatabase(true);
      } else {
        // Table exists but no data - use defaults
        setTestimonials(defaultTestimonials);
        setIsUsingDatabase(false);
      }
    } catch (error) {
      // Any other error - use defaults
      console.info('Using default testimonials data. Database connection issue or table not found.');
      setTestimonials(defaultTestimonials);
      setIsUsingDatabase(false);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <i
        key={index}
        className={`${
          index < rating ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'
        } text-lg`}
      ></i>
    ));
  };

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-[#d6dde8]/20 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-300 rounded mb-4 w-1/3 mx-auto animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 mx-auto animate-pulse"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-pulse">
              <div className="h-20 bg-gray-200 rounded mb-6"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) return null;

  return (
    <section className="py-20 bg-gradient-to-br from-[#d6dde8]/20 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6">
            آراء عملائنا
          </h2>
          <p className="text-xl text-[#8199bc] leading-relaxed max-w-3xl mx-auto">
            تعرف على تجارب عملائنا وقصص نجاحهم معنا في تحقيق أهدافهم المالية والإدارية
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
              <i className="ri-double-quotes-r text-8xl text-[#1c4c84]"></i>
            </div>

            {/* Testimonial Content */}
            <div className="relative z-10">
              <div className="mb-6">
                <div className="flex justify-center mb-4">
                  {renderStars(testimonials[currentIndex].rating || 5)}
                </div>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed text-center mb-8">
                  "{testimonials[currentIndex].testimonial}"
                </p>
              </div>

              <div className="text-center">
                <h4 className="text-xl font-bold text-[#1c4c84] mb-2">
                  {testimonials[currentIndex].client_name}
                </h4>
                <p className="text-[#8199bc] font-medium mb-1">
                  {testimonials[currentIndex].client_position}
                </p>
                <p className="text-[#8199bc]">
                  {testimonials[currentIndex].client_company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          {testimonials.length > 1 && (
            <div className="flex justify-center mt-8 space-x-reverse space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    index === currentIndex
                      ? 'bg-[#1c4c84] scale-125'
                      : 'bg-[#d6dde8] hover:bg-[#8199bc]'
                  }`}
                  aria-label={`التبديل إلى التقييم ${index + 1}`}
                ></button>
              ))}
            </div>
          )}

          {/* Navigation Arrows */}
          {testimonials.length > 1 && (
            <>
              <button
                onClick={() => setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1c4c84] hover:bg-[#1c4c84] hover:text-white transition-all duration-300 cursor-pointer"
                aria-label="التقييم السابق"
              >
                <i className="ri-arrow-right-line text-xl"></i>
              </button>
              <button
                onClick={() => setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1c4c84] hover:bg-[#1c4c84] hover:text-white transition-all duration-300 cursor-pointer"
                aria-label="التقييم التالي"
              >
                <i className="ri-arrow-left-line text-xl"></i>
              </button>
            </>
          )}
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-user-heart-line text-white text-2xl"></i>
            </div>
            <h3 className="text-3xl font-bold text-[#1c4c84] mb-2">+150</h3>
            <p className="text-[#8199bc]">عميل راضٍ</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-briefcase-line text-white text-2xl"></i>
            </div>
            <h3 className="text-3xl font-bold text-[#1c4c84] mb-2">+200</h3>
            <p className="text-[#8199bc]">مشروع منجز</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-star-line text-white text-2xl"></i>
            </div>
            <h3 className="text-3xl font-bold text-[#1c4c84] mb-2">4.9/5</h3>
            <p className="text-[#8199bc]">تقييم العملاء</p>
          </div>
        </div>
      </div>
    </section>
  );
}
