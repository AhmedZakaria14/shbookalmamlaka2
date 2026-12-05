import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from '@/components/SiteImage';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: `مدونة شبوك المملكة | الشبوك والمظلات | ${PHONE_NUMBER}`,
  description: 'اقرأ مقالاتنا المتخصصة حول أعمال الحدادة، تركيب الشبوك الأمنية، المظلات، وبناء المستودعات في السعودية. نصائح هندسية وحلول مبتكرة.',
  alternates: {
    canonical: 'https://www.shbookalmamlaka.com/blog',
  },
  openGraph: {
    title: 'مدونة شبوك المملكة | نصائح وإرشادات الأعمال المعدنية',
    description: 'مقالات متخصصة في أعمال الحدادة والشبوك والأعمال المعدنية في السعودية.',
    url: 'https://www.shbookalmamlaka.com/blog',
  }
};

export default function BlogIndexPage() {
  return (
    <div className="bg-sand-light min-h-screen">
      <script
        key="breadcrumb-blog"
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
                "name": "المدونة",
                "item": "https://www.shbookalmamlaka.com/blog"
              }
            ]
          })
        }}
      />

      {/* Header */}
      <section className="inner-page-hero bg-green-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
            {[...Array(48)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20"></div>
            ))}
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h1 className="font-tajawal text-4xl lg:text-5xl font-black mb-6 leading-tight">
            مدونة شبوك المملكة <br /> 
            <span className="text-gold-base">دليلك لخدمات الشبوك، المظلات، والسواتر</span>
          </h1>
          <p className="text-lg font-cairo text-sand-light leading-relaxed">
            أقوى المقالات والنصائح المتخصصة في تركيب الشبوك الزراعية والأمنية، تصميم المظلات والسواتر، تجهيز المستودعات، وأعمال الحدادة بأعلى معايير الجودة.
          </p>
        </div>
      </section>

      {/* Blog List Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {blogPosts.map((post) => (
            <article key={post.slug} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-sand-alt group transition-all hover:shadow-xl">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src={post.image} 
                    alt={post.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-tajawal font-bold text-green-dark">
                    مقالات متخصصة
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-xs font-cairo text-iron/70 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date || '2026-06-01').toLocaleDateString('ar-SA')}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h2 className="font-tajawal text-2xl font-bold text-green-dark mb-4 group-hover:text-gold-dark transition-colors line-clamp-2 leading-snug">
                    {post.title}{' | '}<bdi dir="ltr" className="inline-block">{PHONE_NUMBER}</bdi>
                  </h2>
                  <p className="font-cairo text-iron line-clamp-3 mb-6 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-gold-dark font-tajawal font-bold group-hover:translate-x-[-8px] transition-transform w-fit">
                    <span>اقرأ المزيد</span>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}

