'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../../lib/supabase';
import Header from '../../../../components/Header';
import Footer from '../../../../components/Footer';

export default function CreateBlogPost() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\u0600-\u06FFa-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();
  };

  const validateForm = (formData: FormData) => {
    const newErrors: {[key: string]: string} = {};

    const title = formData.get('title') as string;
    const excerpt = formData.get('excerpt') as string;
    const content = formData.get('content') as string;

    if (!title?.trim()) newErrors.title = 'عنوان المقال مطلوب';
    if (!excerpt?.trim()) newErrors.excerpt = 'ملخص المقال مطلوب';
    if (!content?.trim()) newErrors.content = 'محتوى المقال مطلوب';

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
      const title = (formData.get('title') as string).trim();
      const slug = generateSlug(title);
      
      const blogPostData = {
        title,
        slug: `${slug}-${Date.now()}`,
        excerpt: (formData.get('excerpt') as string).trim(),
        content: (formData.get('content') as string).trim(),
        status: formData.get('status') as string,
        author: 'Admin',
        meta_description: (formData.get('excerpt') as string).trim().substring(0, 160),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { data, error } = await supabase
        .from('blog_posts')
        .insert([blogPostData])
        .select();

      if (error) {
        throw new Error(`فشل في حفظ المقال: ${error.message}`);
      }

      setFormStatus('success');
      setTimeout(() => {
        router.push(`/admin?tab=blog`);
      }, 2000);

    } catch (error: any) {
      console.error('Blog post creation error:', error);
      setFormStatus('error');
      setTimeout(() => setFormStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#1c4c84] mb-4">إنشاء مقال جديد</h1>
            <p className="text-[#8199bc] text-lg">أضف محتوى جديد إلى مدونة الشركة</p>
          </div>

          {formStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <i className="ri-check-circle-fill text-green-500 text-xl ml-3"></i>
                <p className="text-green-800">تم إنشاء المقال بنجاح. جاري التحويل...</p>
              </div>
            </div>
          )}

          {formStatus === 'error' && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <i className="ri-error-warning-fill text-red-500 text-xl ml-3"></i>
                <p className="text-red-800">حدث خطأ في إنشاء المقال. يرجى المحاولة مرة أخرى.</p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-sm">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label htmlFor="title" className="block text-[#1c4c84] font-semibold mb-2">
                  عنوان المقال <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 ${
                    errors.title ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
                  }`}
                  placeholder="أدخل عنوان المقال..."
                  required
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">
                    <i className="ri-error-warning-line ml-1"></i>
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="excerpt" className="block text-[#1c4c84] font-semibold mb-2">
                  ملخص المقال <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="excerpt"
                  name="excerpt"
                  rows={3}
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 resize-none ${
                    errors.excerpt ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
                  }`}
                  placeholder="ملخص مختصر عن محتوى المقال..."
                  required
                ></textarea>
                {errors.excerpt && (
                  <p className="mt-1 text-sm text-red-600">
                    <i className="ri-error-warning-line ml-1"></i>
                    {errors.excerpt}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="content" className="block text-[#1c4c84] font-semibold mb-2">
                  محتوى المقال <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="content"
                  name="content"
                  rows={15}
                  className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 resize-none ${
                    errors.content ? 'border-red-300 focus:ring-red-500' : 'border-[#d6dde8] focus:ring-[#8199bc]'
                  }`}
                  placeholder="اكتب محتوى المقال هنا..."
                  required
                ></textarea>
                {errors.content && (
                  <p className="mt-1 text-sm text-red-600">
                    <i className="ri-error-warning-line ml-1"></i>
                    {errors.content}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="status" className="block text-[#1c4c84] font-semibold mb-2">
                  حالة المقال
                </label>
                <select
                  id="status"
                  name="status"
                  className="w-full px-4 py-3 pr-8 rounded-lg border border-[#d6dde8] focus:outline-none focus:ring-2 focus:ring-[#8199bc]"
                >
                  <option value="draft">مسودة</option>
                  <option value="published">منشور</option>
                </select>
              </div>

              <div className="flex space-x-reverse space-x-4 pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-2-line animate-spin ml-2"></i>
                      جاري الحفظ...
                    </>
                  ) : (
                    <>
                      <i className="ri-save-line ml-2"></i>
                      حفظ المقال
                    </>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={() => router.push('/admin')}
                  className="bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-arrow-right-line ml-2"></i>
                  العودة
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}