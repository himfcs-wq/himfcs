
'use client';

import { Suspense, lazy, useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSlider from '../components/HeroSlider';
import TestimonialsSection from '../components/TestimonialsSection';
import NewsletterSection from '../components/NewsletterSection';

// Lazy load components that are below the fold
const FeaturesSection = lazy(() => import('./components/FeaturesSection'));
const ServicesPreview = lazy(() => import('./components/ServicesPreview'));
const CTASection = lazy(() => import('./components/CTASection'));

// Loading component for better UX
const SectionSkeleton = ({ height = 'h-96' }: { height?: string }) => (
  <div className={`${height} bg-gradient-to-r from-gray-50 to-gray-100 animate-pulse flex items-center justify-center`} aria-label="Loading content">
    <div className="text-center">
      <div className="w-12 h-12 bg-[#8199bc]/20 rounded-full animate-bounce mx-auto mb-4"></div>
      <div className="text-[#8199bc] text-lg font-medium">Loading...</div>
    </div>
  </div>
);

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Add schema markup after component mounts to avoid hydration mismatch
    if (typeof window !== 'undefined') {
      const homepageSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": "https://himfcs.com/#homepage",
        "url": "https://himfcs.com",
        "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
        "description": "نحو آفاق جديدة في عالم الأعمال - شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن",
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
        },
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://himfcs.com/#organization"
        }
      };

      const servicesSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "خدمات شركة أفق العالمية",
        "description": "مجموعة شاملة من الخدمات الاستشارية المالية والإدارية",
        "numberOfItems": 5,
        "itemListElement": [
          {
            "@type": "Service",
            "position": 1,
            "name": "الخدمات الاستشارية المتعلقة بالجوانب المالية لوائح وانظمة",
            "description": "إعداد الأنظمة واللوائح المالية والمحاسبية والحوكمة والاستدامة",
            "provider": {
              "@id": "https://himfcs.com/#organization"
            },
            "serviceType": "Financial Consulting",
            "url": "https://himfcs.com/services"
          },
          {
            "@type": "Service",
            "position": 2,
            "name": "تحليل وتقييم الاداء المالي",
            "description": "التخطيط المالي واعداد الموازنات التقديرية ودراسات الجدوى",
            "provider": {
              "@id": "https://himfcs.com/#organization"
            },
            "serviceType": "Financial Analysis",
            "url": "https://himfcs.com/services"
          },
          {
            "@type": "Service",
            "position": 3,
            "name": "الخدمات الاستشارية المتعلقة بالجوانب الإدارية",
            "description": "إعداد الهياكل التنظيمية وتطوير الأداء المؤسسي وإدارة الجودة",
            "provider": {
              "@id": "https://himfcs.com/#organization"
            },
            "serviceType": "Administrative Consulting",
            "url": "https://himfcs.com/services"
          },
          {
            "@type": "Service",
            "position": 4,
            "name": "التخطيط الاستراتيجي",
            "description": "إعداد استراتيجية المنشأة والخطط والبرامج التشغيلية",
            "provider": {
              "@id": "https://himfcs.com/#organization"
            },
            "serviceType": "Strategic Planning",
            "url": "https://himfcs.com/services"
          },
          {
            "@type": "Service",
            "position": 5,
            "name": "الخدمات الاستشارية المتعلقة بالموارد البشرية",
            "description": "تحليل القوى العاملة ووضع خطط الموارد البشرية والتدريب",
            "provider": {
              "@id": "https://himfcs.com/#organization"
            },
            "serviceType": "Human Resources",
            "url": "https://himfcs.com/services"
          }
        ]
      };

      // Add schemas to head
      const addSchema = (schema: object, id: string) => {
        const existingScript = document.getElementById(id);
        if (existingScript) existingScript.remove();

        const script = document.createElement('script');
        script.id = id;
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema, null, 2);
        document.head.appendChild(script);
      };

      addSchema(homepageSchema, 'homepage-schema');
      addSchema(servicesSchema, 'services-schema');
    }
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white">
        <div className="animate-pulse">
          <div className="h-20 bg-gray-100"></div>
          <div className="h-screen bg-gray-50"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      {/* Skip Link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-[#1c4c84] text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
      >
        Skip to main content
      </a>

      <HeroSlider />

      <main id="main-content">
        <Suspense fallback={<SectionSkeleton />}>
          <FeaturesSection />
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <ServicesPreview />
        </Suspense>

        <TestimonialsSection />

        <NewsletterSection />

        <Suspense fallback={<SectionSkeleton height="h-64" />}>
          <CTASection />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
