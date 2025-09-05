
import type { Metadata, Viewport } from 'next';
import './globals.css';
import PageTransition from '../components/PageTransition';
import CookieConsent from '../components/CookieConsent';

export const metadata: Metadata = {
  title: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
  description: 'نحو آفاق جديدة في عالم الأعمال - شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن',
  keywords: 'استشارات مالية، استشارات إدارية، تخطيط استراتيجي، تطوير أعمال، اليمن، أفق العالمية، تعز، خدمات مالية، إدارة مخاطر، موارد بشرية',
  authors: [{ name: 'شركة أفق العالمية' }],
  creator: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
  publisher: 'شركة أفق العالمية',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  metadataBase: new URL('https://himfcs.com'),
  manifest: '/manifest.json',
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || '',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ]
  },
  openGraph: {
    title: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
    description: 'نحو آفاق جديدة في عالم الأعمال - شركة رائدة في اليمن',
    type: 'website',
    locale: 'ar_YE',
    url: 'https://himfcs.com',
    siteName: 'شركة أفق العالمية',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'شركة أفق العالمية للخدمات الاستشارية المالية والإدارية',
    description: 'نحو آفاق جديدة في عالم الأعمال',
    images: [ '/logo.png' ],
  },
  alternates: {
    canonical: 'https://himfcs.com',
  },
  category: 'business',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1c4c84',
  colorScheme: 'light',
};

export const dynamic = 'force-dynamic'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning={true}>
      <head>
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="dns-prefetch" href="https://readdy.ai" />
        <link rel="dns-prefetch" href="https://static.readdy.ai" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200;300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#1c4c84" />
        <meta name="msapplication-TileColor" content="#1c4c84" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="geo.region" content="YE-TA" />
        <meta name="geo.placename" content="Taiz, Yemen" />
        <meta name="geo.position" content="13.5795;44.0204" />
        <meta name="ICBM" content="13.5795, 44.0204" />
        
        {/* Hreflang for Arabic */}
        <link rel="alternate" hrefLang="ar" href="https://himfcs.com" />
        <link rel="alternate" hrefLang="ar-YE" href="https://himfcs.com" />
        <link rel="alternate" hrefLang="x-default" href="https://himfcs.com" />

        {/* Base Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://himfcs.com/#organization",
                "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
                "alternateName": "أفق العالمية",
                "url": "https://himfcs.com",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://himfcs.com/logo.png",
                  "width": 400,
                  "height": 200
                },
                "image": "https://himfcs.com/logo.png",
                "description": "شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن، متخصصة في التخطيط الاستراتيجي وتطوير الأعمال",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "جولة وادي القاضي",
                  "addressLocality": "تعز",
                  "addressCountry": "اليمن",
                  "addressRegion": "تعز"
                },
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "telephone": "+967-772-022-499",
                    "contactType": "customer service",
                    "availableLanguage": ["Arabic"],
                    "areaServed": "YE"
                  },
                  {
                    "@type": "ContactPoint",
                    "telephone": "+967-774-289-731",
                    "contactType": "technical support",
                    "availableLanguage": ["Arabic"],
                    "areaServed": "YE"
                  }
                ],
                "email": "info@himfcs.com",
                "foundingDate": "2020",
                "numberOfEmployees": "10-50",
                "areaServed": {
                  "@type": "Country",
                  "name": "Yemen"
                },
                "serviceArea": {
                  "@type": "Country",
                  "name": "Yemen"
                },
                "knowsAbout": [
                  "Financial Consulting",
                  "Administrative Consulting",
                  "Strategic Planning",
                  "Business Development",
                  "Human Resources",
                  "Risk Management"
                ],
                "sameAs": [
                  "https://facebook.com",
                  "https://twitter.com",
                  "https://linkedin.com"
                ]
              },
              null,
              2
            )
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://himfcs.com/#website",
                "url": "https://himfcs.com",
                "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
                "description": "نحو آفاق جديدة في عالم الأعمال - شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن",
                "publisher": {
                  "@id": "https://himfcs.com/#organization"
                },
                "inLanguage": "ar",
                "copyrightYear": 2025,
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": "https://himfcs.com/search?q={search_term_string}"
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              null,
              2
            )
          }}
        />

        {/* Services Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              {
                "@context": "https://schema.org",
                "@type": "ItemList",
                "name": "خدمات شركة أفق العالمية",
                "description": "مجموعة شاملة من الخدمات الاستشارية المالية والإدارية",
                "numberOfItems": 5,
                "itemListElement": [
                  {
                    "@type": "Service",
                    "position": 1,
                    "name": "الخدمات الاستشارية المالية",
                    "description": "إعداد الأنظمة واللوائح المالية والمحاسبية",
                    "provider": { "@id": "https://himfcs.com/#organization" },
                    "serviceType": "Financial Consulting",
                    "url": "https://himfcs.com/services"
                  },
                  {
                    "@type": "Service", 
                    "position": 2,
                    "name": "تحليل الأداء المالي",
                    "description": "التخطيط المالي وإعداد الموازنات",
                    "provider": { "@id": "https://himfcs.com/#organization" },
                    "serviceType": "Financial Analysis",
                    "url": "https://himfcs.com/services"
                  },
                  {
                    "@type": "Service",
                    "position": 3,
                    "name": "الاستشارات الإدارية",
                    "description": "تطوير الهياكل التنظيمية والأداء المؤسسي",
                    "provider": { "@id": "https://himfcs.com/#organization" },
                    "serviceType": "Administrative Consulting", 
                    "url": "https://himfcs.com/services"
                  },
                  {
                    "@type": "Service",
                    "position": 4,
                    "name": "التخطيط الاستراتيجي",
                    "description": "إعداد الاستراتيجيات والخطط التشغيلية",
                    "provider": { "@id": "https://himfcs.com/#organization" },
                    "serviceType": "Strategic Planning",
                    "url": "https://himfcs.com/services"
                  },
                  {
                    "@type": "Service",
                    "position": 5,
                    "name": "استشارات الموارد البشرية",
                    "description": "تطوير وإدارة الموارد البشرية والتدريب",
                    "provider": { "@id": "https://himfcs.com/#organization" },
                    "serviceType": "Human Resources",
                    "url": "https://himfcs.com/services"
                  }
                ]
              },
              null,
              2
            )
          }}
        />
      </head>
      <body
        className="antialiased bg-white text-gray-900 overflow-x-hidden"
        style={{ fontFamily: 'Cairo, sans-serif' }}
        suppressHydrationWarning={true}
      >
        <div id="root" style={{ fontFamily: 'Cairo, sans-serif' }}>
          <PageTransition>
            {children}
          </PageTransition>
          <CookieConsent />
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var img = new Image();
                img.src = "https://himfcs.com/logo.png";
              })();
              setTimeout(function() {
                var clickRankAi = document.createElement("script");
                clickRankAi.src = "https://js.clickrank.ai/seo/3aea07d4-8692-46b9-aab1-bed055578509/script?" + new Date().getTime();
                clickRankAi.async = true;
                clickRankAi.defer = true;
                document.head.appendChild(clickRankAi);
              }, 3000);

              // Ensure Cairo font is applied globally
              document.documentElement.style.fontFamily = 'Cairo, sans-serif';
              document.body.style.fontFamily = 'Cairo, sans-serif';

              // Submit sitemap to Google
              setTimeout(function() {
                fetch('https://www.google.com/ping?sitemap=' + encodeURIComponent('https://himfcs.com/sitemap.xml'))
                  .catch(function() {});
              }, 5000);
            `
          }}
        />
      </body>
    </html>
  );
}