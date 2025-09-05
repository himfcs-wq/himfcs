
'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  status: string;
  author: string;
  meta_description: string;
  created_at: string;
  updated_at: string;
}

const categories = ['جميع المقالات', 'التخطيط المالي', 'الإدارة الاستراتيجية', 'إدارة المخاطر', 'التكنولوجيا المالية', 'تطوير الأعمال', 'الحوكمة المؤسسية'];

const fallbackPosts = [
  {
    id: 1,
    title: 'أهمية التخطيط المالي للشركات الناشئة',
    slug: 'financial-planning-startups',
    excerpt: 'يعتبر التخطيط المالي من أهم العوامل التي تحدد نجاح أو فشل الشركات الناشئة، وفي هذا المقال نستعرض أهم الاستراتيجيات...',
    content: 'محتوى مفصل عن التخطيط المالي للشركات الناشئة...',
    status: 'published',
    author: 'د. أحمد الشامي',
    meta_description: 'دليل شامل للتخطيط المالي للشركات الناشئة',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z'
  },
  {
    id: 2,
    title: 'كيفية تطوير استراتيجية إدارية فعالة',
    slug: 'effective-management-strategy',
    excerpt: 'تطوير الاستراتيجية الإدارية يتطلب فهماً عميقاً للبيئة التنظيمية والعوامل المؤثرة على الأداء، نقدم لك دليلاً شاملاً...',
    content: 'محتوى مفصل عن تطوير الاستراتيجية الإدارية...',
    status: 'published',
    author: 'أ. فاطمة المحمدي',
    meta_description: 'دليل لتطوير استراتيجية إدارية فعالة',
    created_at: '2024-01-12T10:00:00Z',
    updated_at: '2024-01-12T10:00:00Z'
  },
  {
    id: 3,
    title: 'تحديات إدارة المخاطر في البيئة التجارية اليمنية',
    slug: 'risk-management-yemen',
    excerpt: 'تواجه الشركات في اليمن تحديات فريدة في إدارة المخاطر، نناقش في هذا المقال أهم هذه التحديات والحلول المقترحة...',
    content: 'محتوى مفصل عن إدارة المخاطر في اليمن...',
    status: 'published',
    author: 'م. خالد الزهراني',
    meta_description: 'تحديات وحلول إدارة المخاطر في اليمن',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z'
  }
];

export default function Blog() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('جميع المقالات');

  useEffect(() => {
    loadBlogPosts();
  }, []);

  const loadBlogPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      if (data && data.length > 0) {
        setBlogPosts(data);
      } else {
        // Use fallback posts if no posts exist in database
        setBlogPosts(fallbackPosts);
      }
    } catch (error) {
      console.error('Error loading blog posts:', error);
      // Use fallback posts on error
      setBlogPosts(fallbackPosts);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-YE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(' ').length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readTime} دقائق`;
  };

  const getPostImage = (post: BlogPost, index: number) => {
    const imageQueries = [
      'Financial planning for startups, young entrepreneurs planning budget, modern business financial management, startup finance strategy',
      'Strategic management development, business strategy planning, administrative leadership, corporate management meeting',
      'Risk management in Yemen business environment, business challenges and solutions, corporate risk assessment, financial protection',
      'Banking technology and fintech innovation, digital financial services, modern banking solutions, financial technology development',
      'Small business growth strategies, SME development, business expansion planning, entrepreneurial success',
      'Corporate governance in family businesses, institutional governance, family business management, corporate leadership'
    ];
    
    const query = imageQueries[index % imageQueries.length];
    return `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28query%29%7D&width=600&height=300&seq=blog${post.id}&orientation=landscape`;
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded mb-8 w-1/3 mx-auto"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
                    <div className="h-48 bg-gray-300"></div>
                    <div className="p-6">
                      <div className="h-4 bg-gray-300 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="pt-32 pb-20 bg-cover bg-center relative"
        style={{
          backgroundImage: `url(https://readdy.ai/api/search-image?query=Business%20blog%20and%20knowledge%20sharing%2C%20professional%20articles%20and%20insights%2C%20business%20education%20and%20learning%2C%20modern%20library%20setting&width=1200&height=600&seq=blog-hero&orientation=landscape)`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c4c84]/90 to-[#1c4c84]/70"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            مدونة أفق العالمية
          </h1>
          <p className="text-xl text-[#d6dde8] max-w-3xl mx-auto leading-relaxed">
            اكتشف أحدث الأفكار والاتجاهات في عالم الأعمال والاستشارات المالية والإدارية
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-[#d6dde8]/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === category 
                    ? 'bg-[#1c4c84] text-white' 
                    : 'bg-white text-[#1c4c84] hover:bg-[#1c4c84] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {blogPosts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-gradient-to-r from-[#d6dde8]/20 to-white rounded-3xl overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div 
                  className="h-64 lg:h-auto bg-cover bg-center"
                  style={{ backgroundImage: `url(${getPostImage(blogPosts[0], 0)})` }}
                ></div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-reverse space-x-4 mb-4">
                    <span className="bg-[#1c4c84] text-white px-4 py-2 rounded-full text-sm font-semibold">
                      مقال مميز
                    </span>
                    <span className="text-[#8199bc] text-sm">مقال جديد</span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-[#1c4c84] mb-4 leading-tight">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-[#8199bc] text-lg leading-relaxed mb-6">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-reverse space-x-4">
                      <span className="text-[#8199bc] text-sm">{blogPosts[0].author}</span>
                      <span className="text-[#8199bc] text-sm">{formatDate(blogPosts[0].created_at)}</span>
                      <span className="text-[#8199bc] text-sm">{getReadTime(blogPosts[0].content)}</span>
                    </div>
                    <Link 
                      href={`/blog/${blogPosts[0].slug}`} 
                      className="bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
                    >
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-20 bg-[#d6dde8]/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1c4c84] mb-6">
              أحدث المقالات
            </h2>
            <p className="text-xl text-[#8199bc] max-w-3xl mx-auto leading-relaxed">
              تابع أحدث الأفكار والنصائح من خبرائنا في مختلف المجالات
            </p>
          </div>

          {blogPosts.length > 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post, index) => (
                <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <div 
                    className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url(${getPostImage(post, index + 1)})` }}
                  ></div>
                  <div className="p-6">
                    <div className="flex items-center space-x-reverse space-x-3 mb-3">
                      <span className="bg-[#8ca4c4]/20 text-[#1c4c84] px-3 py-1 rounded-full text-xs font-semibold">
                        مقال
                      </span>
                      <span className="text-[#8199bc] text-xs">{getReadTime(post.content)}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1c4c84] mb-3 leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-[#8199bc] text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[#1c4c84] font-semibold text-sm">{post.author}</p>
                        <p className="text-[#8199bc] text-xs">{formatDate(post.created_at)}</p>
                      </div>
                      <Link 
                        href={`/blog/${post.slug}`} 
                        className="text-[#1c4c84] hover:text-[#8199bc] transition-colors cursor-pointer"
                      >
                        <i className="ri-arrow-left-line text-xl"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <i className="ri-article-line text-4xl text-gray-400 mb-4"></i>
              <p className="text-gray-500 text-lg">لا توجد مقالات منشورة حالياً</p>
              <p className="text-gray-400 text-sm mt-2">يمكنك إنشاء مقالات جديدة من لوحة التحكم الإدارية</p>
            </div>
          )}

          {blogPosts.length > 1 && (
            <div className="text-center mt-12">
              <button className="bg-gradient-to-r from-[#1c4c84] to-[#8199bc] text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer">
                تحميل المزيد من المقالات
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-[#1c4c84] to-[#8199bc] rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">
              اشترك في نشرتنا الإخبارية
            </h2>
            <p className="text-xl text-[#d6dde8] mb-8 leading-relaxed">
              احصل على آخر المقالات والنصائح المالية والإدارية مباشرة في بريدك الإلكتروني
            </p>
            <form id="newsletter-form" className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                name="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 px-6 py-4 rounded-full text-[#1c4c84] text-lg focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
              <button
                type="submit"
                className="bg-white text-[#1c4c84] px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg transition-all duration-300 whitespace-nowrap cursor-pointer"
              >
                اشتراك
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
