import type {Metadata} from 'next';
import { Noto_Kufi_Arabic, IBM_Plex_Sans_Arabic } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const notoKufi = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-tajawal', // Keeping variable names to map to existing classes
});

const ibmPlex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cairo',
});

import { LOGO_URL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'متخصص شبوك ومظلات في السعودية | شبوك، مظلات، مستودعات',
  description: 'أفضل متخصص شبوك، مظلات، حدادة، وبناء مستودعات في جميع مناطق المملكة. تغطية 13 منطقة، وتصاميم هندسية دقيقة. اطلب عرض سعر الآن! 0554202751',
  keywords: ['شبوك المملكة', 'تركيب شبوك', 'توريد شبوك', 'شبوك مجلفنة', 'مظلات', 'مظلات سيارات', 'حدادة بوابات', 'بناء مستودعات', 'هناجر', 'مظلات وسواتر', 'الأعمال المعدنية', 'السعودية'],
  metadataBase: new URL('https://shbookalmamlaka.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: LOGO_URL,
    apple: LOGO_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'متخصص شبوك ومظلات في السعودية | تنفيذ احترافي وتغطية لـ 13 منطقة',
    description: 'تركيب شبوك، مظلات، حدادة، ومستودعات بأعلى المعايير لكل مناطق المملكة. تواصل الآن للحصول على استشارة هندسية ومقايسة مجانية.',
    url: 'https://shbookalmamlaka.com',
    siteName: 'شبوك المملكة',
    locale: 'ar_SA',
    type: 'website',
    images: [
      {
        url: LOGO_URL,
        width: 1200,
        height: 630,
        alt: 'شبوك المملكة لتنفيذ المظلات والمستودعات والحدادة',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'متخصص شبوك ومظلات في السعودية | شبوك المملكة',
    description: 'نفخر بتقديم خدمات تركيب الشبوك، المظلات، الحدادة وتجهيز المستودعات لجميع مشاريع الفلل والمزارع والمنشآت. احصل على تسعيرتك الآن.',
    images: [LOGO_URL],
  },
  other: {
    'google-site-verification': ['jwLvYP9FBIuxCkILyIXaBgMBZSZxs_NQ7wQsKQIOnzw', 'qj1L2mp26x3dDJ1N-8BX_BWar9cx3eIoQLlWFMs6FQY'],
  },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingContactButtons from '@/components/FloatingContactButtons';
import TopBar from '@/components/TopBar';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ar" dir="rtl" className={`${notoKufi.variable} ${ibmPlex.variable}`}>
      <body className="font-sans antialiased text-charcoal bg-sand-light selection:bg-gold-base/30" suppressHydrationWarning>
        <Script id="gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KFW2RK5F');`
        }} />
        <TopBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingContactButtons />
        
        {/* LocalBusiness Schema representing the main entity covering 13 regions */}
        <script
          key="ldjson-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              "name": "شبوك المملكة",
              "alternateName": "شبوك المملكة في السعودية",
              "description": "متخصص في توريد وتركيب الشبوك، المظلات، السواتر، أعمال الحدادة، وبناء المستودعات والهناجر وفق أعلى مقاييس الجودة السعودية.",
              "url": "https://shbookalmamlaka.com/",
              "telephone": "+966554202751",
              "priceRange": "$$",
              "image": LOGO_URL,
              "areaServed": [
                { "@type": "Country", "name": "Saudi Arabia" },
                { "@type": "AdministrativeArea", "name": "Riyadh Region" },
                { "@type": "AdministrativeArea", "name": "Makkah Region" },
                { "@type": "AdministrativeArea", "name": "Eastern Province" },
                { "@type": "AdministrativeArea", "name": "Al Madinah Region" },
                { "@type": "AdministrativeArea", "name": "Al Qassim Region" },
                { "@type": "AdministrativeArea", "name": "Hail Region" }
              ],
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "SA",
                "addressRegion": "الرياض"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "أعمال الشبوك والمظلات والحدادة",
                "itemListElement": [
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "تركيب شبوك وتوريد شبوك", "description": "تنفيذ شبوك للمزارع والأراضي الفضاء والمنشآت لحمايتها"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "تركيب مظلات وسواتر", "description": "تنفيذ مظلات سيارات وسواتر جدارية قماشية وحديدية"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "أعمال حدادة احترافية", "description": "بوابات ليزر ودرابزين وشبابيك حماية بتصاميم حسب الطلب"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "بناء وتجهيز مستودعات", "description": "بناء هناجر ومستودعات عازلة مطابقة لاشتراطات الدفاع المدني"}}
                ]
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+966554202751",
                "contactType": "customer service",
                "availableLanguage": ["Arabic", "English"],
                "contactOption": "TollFree"
              }
            })
          }}
        />

        {/* Global Breadcrumb Schema */}
        <script
          key="ldjson-breadcrumb"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "الرئيسية",
                  "item": "https://shbookalmamlaka.com/"
                }
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
