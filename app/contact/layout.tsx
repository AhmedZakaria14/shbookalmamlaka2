import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: `تواصل معنا لطلب تسعيرة شبوك ومظلات | ${PHONE_NUMBER}`,
  description: 'اتصل بنا الآن لطلب تسعيرة أو معاينة ميدانية مجانية لمشاريع الشبوك والمظلات والمستودعات في السعودية. متواجدون لخدمتك في جميع مناطق المملكة.',
  alternates: {
    canonical: 'https://www.shbookalmamlaka.com/contact',
  },
  openGraph: {
    title: 'تواصل معنا - شبوك المملكة',
    description: 'نوفر لك استشارات هندسية سريعة وتسعيرة دقيقة. اتصل الآن.',
    url: 'https://www.shbookalmamlaka.com/contact',
  }
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        key="breadcrumb-contact"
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
                "item": "https://www.shbookalmamlaka.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "تواصل معنا",
                "item": "https://www.shbookalmamlaka.com/contact"
              }
            ]
          })
        }}
      />
      {children}
    </>
  )
}
