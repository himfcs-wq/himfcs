
'use client';

import { Suspense, useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const ContactForm = () => {
  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = (formData: FormData) => {
    const newErrors: {[key: string]: string} = {};

    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const service = formData.get('service') as string;
    const message = formData.get('message') as string;

    if (!firstName?.trim()) newErrors.firstName = 'الاسم الأول مطلوب';
    if (!lastName?.trim()) newErrors.lastName = 'اسم العائلة مطلوب';
    if (!email?.trim()) newErrors.email = 'البريد الإلكتروني مطلوب';
    else if (!/\S+@\S+\.(\S+)/.test(email)) newErrors.email = 'يرجى إدخال بريد إلكتروني صحيح';
    if (!phone?.trim()) newErrors.phone = 'رقم الهاتف مطلوب';
    if (!service) newErrors.service = 'يرجى اختيار نوع الخدمة';
    if (!message?.trim()) newErrors.message = 'تفاصيل الطلب مطلوبة';
    else if (message.length > 500) newErrors.message = 'يجب أن تكون تفاصيل الطلب أقل من 500 حرف';

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const serviceOptions: {[key: string]: string} = {
        'financial-regulations': 'الخدمات الاستشارية المتعلقة بالجوانب المالية لوائح وانظمة',
        'financial-analysis': 'تحليل وتقييم الاداء المالي',
        'administrative': 'الخدمات الاستشارية المتعلقة بالجوانب الإدارية',
        'strategic-planning': 'التخطيط الاستراتيجي',
        'human-resources': 'الخدمات الاستشارية المتعلقة بالموارد البشرية'
      };

      // Prepare form data for submission
      const submitData = new FormData();
      submitData.append('name', `${formData.get('firstName')} ${formData.get('lastName')}`.trim());
      submitData.append('email', (formData.get('email') as string).trim());
      submitData.append('phone', (formData.get('phone') as string).trim());
      submitData.append('company', formData.get('company') ? (formData.get('company') as string).trim() : '');
      submitData.append('service', serviceOptions[formData.get('service') as string] || (formData.get('service') as string));
      submitData.append('message', (formData.get('message') as string).trim());

      const response = await fetch('https://readdy.ai/api/form/d2ta37u13qhnoas8f0ug', {
        method: 'POST',
        body: submitData
      });

      if (response.ok) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setFormStatus(''), 5000);
      } else {
        throw new Error('Form submission failed');
      }

    } catch (error: any) {
      console.error('Form submission error:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#d6dde8]/10 to-white rounded-2xl p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-[#1c4c84] mb-8">
        احجز استشارة مجانية
      </h2>

      {formStatus === 'success' && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg" role="alert" aria-live="polite">
          <div className="flex items-center">
            <i className="ri-check-circle-fill text-green-500 text-xl ml-3" aria-hidden="true"></i>
            <p className="text-green-800">تم إرسال طلبك بنجاح. سنتواصل معك قريباً.</p>
          </div>
        </div>
      )}

      {formStatus === 'error' && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg" role="alert" aria-live="polite">
          <div className="flex items-center">
            <i className="ri-error-warning-fill text-red-500 text-xl ml-3" aria-hidden="true"></i>
            <p className="text-red-800">حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.</p>
          </div>
        </div>
      )}

      <form 
        id="contact-form" 
        className="space-y-6" 
        onSubmit={handleSubmit} 
        noValidate
        data-readdy-form
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-[#1c4c84] font-semibold mb-2 text-base">
              الاسم الأول <span className="text-red-500" aria-label="مطلوب">*</span>
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base min-h-[48px] ${
                errors.firstName ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
              }`}
              required
              aria-describedby={errors.firstName ? "firstName-error" : undefined}
              aria-invalid={!!errors.firstName}
            />
            {errors.firstName && (
              <p id="firstName-error" className="mt-1 text-sm text-red-600" role="alert">
                <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
                {errors.firstName}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="lastName" className="block text-[#1c4c84] font-semibold mb-2 text-base">
              اسم العائلة <span className="text-red-500" aria-label="مطلوب">*</span>
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base min-h-[48px] ${
                errors.lastName ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
              }`}
              required
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
              aria-invalid={!!errors.lastName}
            />
            {errors.lastName && (
              <p id="lastName-error" className="mt-1 text-sm text-red-600" role="alert">
                <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
                {errors.lastName}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-[#1c4c84] font-semibold mb-2 text-base">
            البريد الإلكتروني <span className="text-red-500" aria-label="مطلوب">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base min-h-[48px] ${
              errors.email ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
            }`}
            required
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
              <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-[#1c4c84] font-semibold mb-2 text-base">
            رقم الهاتف <span className="text-red-500" aria-label="مطلوب">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base min-h-[48px] ${
              errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
            }`}
            required
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">
              <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="service" className="block text-[#1c4c84] font-semibold mb-2 text-base">
            نوع الخدمة المطلوبة <span className="text-red-500" aria-label="مطلوب">*</span>
          </label>
          <select
            id="service"
            name="service"
            className={`w-full px-4 py-3 pr-8 rounded-lg border focus:outline-none focus:ring-2 text-base min-h-[48px] ${
              errors.service ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
            }`}
            required
            aria-describedby={errors.service ? "service-error" : undefined}
            aria-invalid={!!errors.service}
          >
            <option value="">اختر نوع الخدمة</option>
            <option value="financial-regulations">الخدمات الاستشارية المتعلقة بالجوانب المالية لوائح وانظمة</option>
            <option value="financial-analysis">تحليل وتقييم الاداء المالي</option>
            <option value="administrative">الخدمات الاستشارية المتعلقة بالجوانب الإدارية</option>
            <option value="strategic-planning">التخطيط الاستراتيجي</option>
            <option value="human-resources">الخدمات الاستشارية المتعلقة بالموارد البشرية</option>
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1 text-sm text-red-600" role="alert">
              <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
              {errors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-[#1c4c84] font-semibold mb-2 text-base">
            اسم الشركة/المؤسسة
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full px-4 py-3 rounded-lg border border-[#d6dde8] focus:outline-none focus:ring-2 focus:ring-[#8199bc] text-base min-h-[48px]"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-[#1c4c84] font-semibold mb-2 text-base">
            تفاصيل الطلب <span className="text-red-500" aria-label="مطلوب">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={500}
            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 text-base resize-none ${
              errors.message ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
            }`}
            placeholder="أخبرنا عن احتياجاتك وأهدافك بالتفصيل..."
            required
            aria-describedby={`message-help ${errors.message ? 'message-error' : ''}`}
            aria-invalid={!!errors.message}
          ></textarea>
          <div className="flex justify-between items-center mt-1">
            <p id="message-help" className="text-sm text-[#8199bc]">الحد الأقصى 500 حرف</p>
          </div>
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-600" role="alert">
              <i className="ri-error-warning-line ml-1" aria-hidden="true"></i>
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white py-4 rounded-lg text-lg font-bold hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 min-h-[48px] flex items-center justify-center"
          aria-label={isSubmitting ? "جاري إرسال طلب الاستشارة" : "إرسال طلب الاستشارة"}
        >
          {isSubmitting ? (
            <>
              <i className="ri-loader-2-line animate-spin ml-2" aria-hidden="true"></i>
              جاري الإرسال...
            </>
          ) : (
            <>
              <i className="ri-send-plane-fill ml-2" aria-hidden="true"></i>
              احجز الاستشارة الآن
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#1c4c84] text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-white"
      >
        تخطي إلى المحتوى الرئيسي
      </a>

      {/* Hero Section */}
      <section 
        className="pt-32 pb-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `url(https://readdy.ai/api/search-image?query=Professional%20business%20contact%20and%20communication%2C%20modern%20office%20consultation%20room%2C%20Yemen%20business%20environment%2C%20client%20meeting%20space&width=1200&height=600&seq=contact-hero&orientation=landscape)`
        }}
        aria-labelledby="contact-hero-heading"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 id="contact-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            تواصل معنا
          </h1>
          <p className="text-lg md:text-xl text-[#d6dde8] max-w-3xl mx-auto leading-relaxed">
            نحن هنا لمساعدتك في تحقيق أهدافك المالية والإدارية
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main id="main-content">
        {/* Contact Form and Info */}
        <section className="py-20 bg-white" aria-labelledby="contact-section-heading">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <Suspense fallback={
                <div className="bg-gray-100 rounded-2xl p-8 animate-pulse" aria-label="تحميل نموذج الاتصال">
                  <div className="h-8 bg-gray-300 rounded mb-8 w-1/2"></div>
                  <div className="space-y-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="h-12 bg-gray-300 rounded"></div>
                    ))}
                  </div>
                </div>
              }>
                <ContactForm />
              </Suspense>

              {/* Contact Information */}
              <div className="space-y-8">
                <div>
                  <h2 id="contact-section-heading" className="text-3xl font-bold text-[#1c4c84] mb-6">
                    معلومات التواصل
                  </h2>
                  <p className="text-[#8199bc] text-lg leading-relaxed mb-8">
                    نحن متاحون للإجابة على جميع استفساراتك وتقديم المساعدة في أي وقت
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-reverse space-x-4 p-6 bg-gradient-to-br from-[#d6dde8]/20 to-white rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-map-pin-line text-white text-xl" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1c4c84] mb-2">العنوان</h3>
                      <address className="text-[#8199bc] leading-relaxed not-italic">
                        جولة وادي القاضي - تعز - اليمن
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start space-x-reverse space-x-4 p-6 bg-gradient-to-br from-[#d6dde8]/20 to-white rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-phone-line text-white text-xl" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1c4c84] mb-2">الهاتف</h3>
                      <div className="text-[#8199bc] leading-relaxed space-y-1">
                        <p><a href="tel:+967772022499" className="hover:text-[#1c4c84] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1c4c84] rounded">+967 772 022 499</a></p>
                        <p><a href="tel:+967774289731" className="hover:text-[#1c4c84] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1c4c84] rounded">+967 774 289 731</a></p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-reverse space-x-4 p-6 bg-gradient-to-br from-[#d6dde8]/20 to-white rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-mail-line text-white text-xl" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1c4c84] mb-2">البريد الإلكتروني</h3>
                      <div className="text-[#8199bc] leading-relaxed space-y-1">
                        <p><a href="mailto:info@himfcs.com" className="hover:text-[#1c4c84] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1c4c84] rounded">info@himfcs.com</a></p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-reverse space-x-4 p-6 bg-gradient-to-br from-[#d6dde8]/20 to-white rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-time-line text-white text-xl" aria-hidden="true"></i>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1c4c84] mb-2">ساعات العمل</h3>
                      <div className="text-[#8199bc] leading-relaxed">
                        <p>متاح 24 ساعة / 7 أيام في الأسبوع</p>
                        <p>خدمة العملاء المستمرة</p>
                        <p>استجابة سريعة للاستفسارات</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div>
                  <h3 className="text-xl font-bold text-[#1c4c84] mb-4">تابعنا على</h3>
                  <div className="flex space-x-reverse space-x-4" role="list" aria-label="روابط وسائل التواصل الاجتماعي">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84]" aria-label="تابعنا على فيسبوك">
                      <i className="ri-facebook-fill text-white text-xl" aria-hidden="true"></i>
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84]" aria-label="تابعنا على تويتر">
                      <i className="ri-twitter-fill text-white text-xl" aria-hidden="true"></i>
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84]" aria-label="تابعنا على لينكد إن">
                      <i className="ri-linkedin-fill text-white text-xl" aria-hidden="true"></i>
                    </a>
                    <a href="https://wa.me/967772022499" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1c4c84]" aria-label="تواصل معنا عبر واتساب">
                      <i className="ri-whatsapp-fill text-white text-xl" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-[#d6dde8]/30" aria-labelledby="location-heading">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 id="location-heading" className="text-4xl font-bold text-[#1c4c84] mb-6">موقعنا</h2>
              <p className="text-xl text-[#8199bc] leading-relaxed">
                زرنا في مكتبنا الرئيسي في تعز
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15424.123456789012!2d44.0204!3d13.5795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x160ff0123456789a%3A0x123456789abcdef0!2sWadi%20Al-Qadi%20Road%2C%20Taizz%2C%20Yemen!5e0!3m2!1sen!2s!4v1697000000000!5m2!1sen!2s"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع شركة أفق العالمية في تعز، اليمن"
                aria-label="خريطة تفاعلية تعرض موقع شركة أفق العالمية في تعز، اليمن"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
