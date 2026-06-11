import type {Metadata} from 'next';
import { Noto_Kufi_Arabic, IBM_Plex_Sans_Arabic } from 'next/font/google';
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
  title: 'مقاول شبوك في المملكة العربية السعودية | شبوك مظلات حدادة مستودعات',
  description: 'مقاول شبوك في المملكة العربية السعودية متخصص في تركيب الشبوك والمظلات وأعمال الحدادة وبناء المستودعات في جميع مناطق المملكة. اتصل: 0554202751',
  keywords: 'مقاول شبوك, شبوك المملكة, تركيب شبوك, شبوك الرياض, شبوك جدة, شبوك السعودية, مظلات سيارات, أعمال حدادة, مستودعات السعودية, شبوك حديدية, مقاول حدادة',
  metadataBase: new URL('https://shbookalmamlaka.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: LOGO_URL,
    apple: LOGO_URL,
  },
  robots: 'index, follow',
  openGraph: {
    title: 'مقاول شبوك في المملكة | شبوك المملكة',
    description: 'تركيب شبوك ومظلات وحدادة ومستودعات في جميع مناطق المملكة العربية السعودية',
    url: '/',
    type: 'website',
    images: [
      {
        url: LOGO_URL,
        width: 1200,
        height: 630,
        alt: 'شبوك المملكة',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مقاول شبوك في المملكة | شبوك المملكة',
    description: 'تركيب شبوك ومظلات وحدادة ومستودعات في جميع مناطق المملكة العربية السعودية',
    images: [LOGO_URL],
  },
};

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import TopBar from '@/components/TopBar';

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ar" dir="rtl" className={`${notoKufi.variable} ${ibmPlex.variable}`}>
      <body className="font-sans antialiased text-charcoal bg-sand-light" suppressHydrationWarning>
        <TopBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              "name": "شبوك المملكة",
              "alternateName": "مقاول شبوك في المملكة",
              "description": "مقاول شبوك في المملكة العربية السعودية متخصص في تركيب الشبوك والمظلات وأعمال الحدادة وبناء المستودعات",
              "url": "https://shbookalmamlaka.com/",
              "telephone": "+966554202751",
              "priceRange": "$$",
              "areaServed": {
                "@type": "Country",
                "name": "Saudi Arabia"
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "SA"
              },
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "خدمات شبوك المملكة",
                "itemListElement": [
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "تركيب شبوك حديدية", "description": "تركيب جميع أنواع الشبوك الحديدية والمجلفنة للمزارع والأراضي والمنشآت"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "تركيب مظلات", "description": "مظلات سيارات وحدائق وملاعب ومداخل لجميع الاستخدامات"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "أعمال حدادة", "description": "بوابات وأسوار ودرابزين وشبابيك أمنية وتشكيلات حديدية"}},
                  {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "بناء مستودعات", "description": "بناء وتجهيز مستودعات تجارية وصناعية بمواصفات عالمية"}}
                ]
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+966554202751",
                "contactType": "customer service",
                "availableLanguage": "Arabic",
                "contactOption": "TollFree"
              },
              "sameAs": []
            })
          }}
        />
      </body>
    </html>
  );
}
