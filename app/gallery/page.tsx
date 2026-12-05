import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Camera } from 'lucide-react';
import CTASection from '@/components/CTASection';
import GallerySkeleton from '@/components/GallerySkeleton';

export const metadata: Metadata = {
  title: `معرض مشاريع الشبوك والمظلات المنفذة | ${PHONE_NUMBER}`,
  description: 'تصفح سجل مشاريعنا المنفذة محلياً من تركيب الشبوك والمظلات والسواتر والمستودعات. أكثر من 50 نموذج لأعمالنا في الرياض، جدة، وكافة مناطق السعودية.',
  alternates: {
    canonical: 'https://www.shbookalmamlaka.com/gallery',
  },
  openGraph: {
    title: 'معرض مشاريع الشبوك والمظلات',
    description: 'مشاريع حقيقية منفذة من تركيب شبوك، سواتر، مظلات، وبناء مستودعات بمواصفات مطابقة.',
    url: 'https://www.shbookalmamlaka.com/gallery',
  }
}

// Code-split the heavy dynamic parts including images list and search/tab filter state
const DynamicGallery = dynamic(() => import('@/components/DynamicGallery'), {
  loading: () => <GallerySkeleton />,
});

export default function GalleryPage() {
  return (
    <div className="bg-sand-light min-h-screen">
      <script
        key="breadcrumb-gallery"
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
                "name": "سجل مشاريعنا",
                "item": "https://www.shbookalmamlaka.com/gallery"
              }
            ]
          })
        }}
      />
      {/* Header (Server Rendered for instant First Contentful Paint) */}
      <section className="inner-page-hero bg-green-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
            {[...Array(48)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20"></div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-3 mb-6 bg-white/10 px-6 py-2 rounded-full border border-white/20">
            <Camera className="w-5 h-5 text-gold-base" />
            <span className="font-tajawal font-bold text-gold-base font-black">معرض حقيقي لأعمالنا المنفذة</span>
          </div>
          <h1 className="font-tajawal text-5xl lg:text-7xl font-black mb-8 leading-tight">سجل مشاريعنا</h1>
          <p className="text-xl font-cairo text-sand-light max-w-2xl mx-auto leading-relaxed">
            تصفح أعمالنا وقائمة الصور الكاملة المنفذة محلياً بمواصفاتنا الهندسية القياسية وبجودة عالية في كافة مدن المملكة.
          </p>
        </div>
      </section>

      {/* Code-split Dynamic Interactive Area */}
      <DynamicGallery />

      {/* Footer CTA Section */}
      <CTASection />
    </div>
  );
}
