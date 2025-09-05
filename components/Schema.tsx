'use client';

import { usePathname } from 'next/navigation';

interface SchemaProps {
  type?: 'organization' | 'website' | 'webpage' | 'article' | 'service' | 'breadcrumb';
  title?: string;
  description?: string;
  image?: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  service?: {
    name: string;
    description: string;
    provider: string;
    areaServed: string;
    serviceType: string;
  };
  breadcrumbs?: Array<{
    name: string;
    url: string;
  }>;
}

export default function Schema({ 
  type = 'webpage', 
  title, 
  description, 
  image, 
  author, 
  datePublished, 
  dateModified,
  service,
  breadcrumbs 
}: SchemaProps) {
  const pathname = usePathname();
  const baseUrl = 'https://himfcs.com';
  const currentUrl = `${baseUrl}${pathname}`;

  // Organization Schema - Used on all pages
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
    "alternateName": "أفق العالمية",
    "url": baseUrl,
    "logo": {
      "@type": "ImageObject",
      "url": "https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/ab51987355ee20d6ece3397281cb229e.png",
      "width": 400,
      "height": 200
    },
    "image": "https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/ab51987355ee20d6ece3397281cb229e.png",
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
  };

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    "url": baseUrl,
    "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
    "description": "نحو آفاق جديدة في عالم الأعمال - شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن",
    "publisher": {
      "@id": `${baseUrl}/#organization`
    },
    "inLanguage": "ar",
    "copyrightYear": new Date().getFullYear(),
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${baseUrl}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // Generate schema based on type
  const generateSchema = () => {
    const schemas: any[] = [organizationSchema];

    if (type === 'website' || pathname === '/') {
      schemas.push(websiteSchema);
    }

    // Webpage Schema
    if (type === 'webpage' || type === 'article') {
      let webpageSchema: any = {
        "@context": "https://schema.org",
        "@type": type === 'article' ? "Article" : "WebPage",
        "@id": `${currentUrl}/#webpage`,
        "url": currentUrl,
        "name": title || "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
        "description": description || "نحو آفاق جديدة في عالم الأعمال",
        "isPartOf": {
          "@id": `${baseUrl}/#website`
        },
        "about": {
          "@id": `${baseUrl}/#organization`
        },
        "inLanguage": "ar",
        "datePublished": datePublished || "2024-01-01",
        "dateModified": dateModified || new Date().toISOString().split('T')[0],
        "author": author ? {
          "@type": "Person",
          "name": author
        } : {
          "@id": `${baseUrl}/#organization`
        },
        "publisher": {
          "@id": `${baseUrl}/#organization`
        }
      };

      if (image) {
        webpageSchema["image"] = {
          "@type": "ImageObject",
          "url": image,
          "width": 1200,
          "height": 630
        };
      }

      schemas.push(webpageSchema);
    }

    // Service Schema
    if (type === 'service' && service) {
      const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.name,
        "description": service.description,
        "provider": {
          "@id": `${baseUrl}/#organization`
        },
        "areaServed": {
          "@type": "Country",
          "name": service.areaServed || "Yemen"
        },
        "serviceType": service.serviceType,
        "category": "Business Consulting",
        "url": currentUrl,
        "offers": {
          "@type": "Offer",
          "availability": "https://schema.org/InStock",
          "price": "0",
          "priceCurrency": "YER",
          "description": "Free consultation available"
        }
      };

      schemas.push(serviceSchema);
    }

    // Breadcrumb Schema
    if (breadcrumbs && breadcrumbs.length > 0) {
      const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.url
        }))
      };

      schemas.push(breadcrumbSchema);
    }

    // FAQ Schema for services and about pages
    if (pathname === '/services' || pathname === '/about') {
      const faqSchema = {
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
            "name": "في أي المناطق تقدمون خدماتكم؟",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "نقدم خدماتنا في جميع أنحاء اليمن مع التركيز الأساسي في محافظة تعز"
            }
          }
        ]
      };

      schemas.push(faqSchema);
    }

    // Local Business Schema for contact page
    if (pathname === '/contact') {
      const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${baseUrl}/#localbusiness`,
        "name": "شركة أفق العالمية للخدمات الاستشارية المالية والإدارية",
        "image": "https://static.readdy.ai/image/f01d069de9648afc1fc061d75fe35c05/ab51987355ee20d6ece3397281cb229e.png",
        "description": "شركة رائدة في تقديم الخدمات الاستشارية المالية والإدارية في اليمن",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "جولة وادي القاضي",
          "addressLocality": "تعز",
          "addressCountry": "اليمن",
          "addressRegion": "تعز"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.5795",
          "longitude": "44.0204"
        },
        "telephone": "+967-772-022-499",
        "email": "info@himfcs.com",
        "url": baseUrl,
        "openingHours": "Mo-Su 00:00-23:59",
        "priceRange": "$",
        "currenciesAccepted": "YER",
        "paymentAccepted": "Cash, Bank Transfer",
        "areaServed": {
          "@type": "Country",
          "name": "Yemen"
        }
      };

      schemas.push(localBusinessSchema);
    }

    return schemas;
  };

  const schemas = generateSchema();

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema, null, 2)
          }}
        />
      ))}
    </>
  );
}