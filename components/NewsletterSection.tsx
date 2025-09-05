'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setStatus('');

    try {
      // Check if email already exists
      const { data: existingSubscriber, error: checkError } = await supabase
        .from('newsletter_subscribers')
        .select('id')
        .eq('email', email.toLowerCase().trim())
        .single();

      if (existingSubscriber) {
        setStatus('exists');
        setIsSubmitting(false);
        setTimeout(() => setStatus(''), 5000);
        return;
      }

      // Add new subscriber
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{
          email: email.toLowerCase().trim(),
          status: 'active',
          subscribed_at: new Date().toISOString()
        }]);

      if (error) throw error;

      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(''), 5000);

    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-[#1c4c84] to-[#8199bc] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 border border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            ابق على اطلاع دائم
          </h2>
          <p className="text-xl text-[#d6dde8] leading-relaxed max-w-3xl mx-auto">
            اشترك في نشرتنا الإخبارية للحصول على آخر الأخبار والنصائح المالية والإدارية
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {status === 'success' && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-center">
                <i className="ri-check-circle-fill text-green-500 text-xl ml-3"></i>
                <p className="text-green-800">تم الاشتراك بنجاح! شكراً لانضمامك إلينا.</p>
              </div>
            </div>
          )}

          {status === 'exists' && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center justify-center">
                <i className="ri-information-fill text-yellow-500 text-xl ml-3"></i>
                <p className="text-yellow-800">هذا البريد الإلكتروني مشترك بالفعل في نشرتنا الإخبارية.</p>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center justify-center">
                <i className="ri-error-warning-fill text-red-500 text-xl ml-3"></i>
                <p className="text-red-800">حدث خطأ في الاشتراك. يرجى المحاولة مرة أخرى.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full px-6 py-4 rounded-full border-2 border-white/20 bg-white/10 text-white placeholder-white/70 focus:outline-none focus:border-white focus:bg-white/20 transition-all duration-300 text-lg"
                required
                disabled={isSubmitting}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting || !email.trim()}
              className="px-8 py-4 bg-white text-[#1c4c84] rounded-full font-bold text-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 whitespace-nowrap cursor-pointer flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <i className="ri-loader-2-line animate-spin ml-2"></i>
                  جاري الاشتراك...
                </>
              ) : (
                <>
                  <i className="ri-mail-send-line ml-2"></i>
                  اشترك الآن
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-[#d6dde8] text-sm">
              <i className="ri-lock-line ml-1"></i>
              نحن نحترم خصوصيتك ولن نشارك بياناتك مع أطراف ثالثة
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-newspaper-line text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">نشرة أسبوعية</h3>
            <p className="text-[#d6dde8]">تحديثات منتظمة حول السوق والاستثمارات</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-lightbulb-line text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">نصائح متخصصة</h3>
            <p className="text-[#d6dde8]">إرشادات مالية وإدارية من خبرائنا</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-vip-crown-line text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">محتوى حصري</h3>
            <p className="text-[#d6dde8]">وصول مبكر للمقالات والتقارير المهمة</p>
          </div>
        </div>
      </div>
    </section>
  );
}