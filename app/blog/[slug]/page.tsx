import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';
import Image from '@/components/SiteImage';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { blogPosts } from '@/lib/blog-data';
import CTASection from '@/components/CTASection';

const articleUpdatedAt = '2026-12-05';

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: 'مقال غير موجود',
    };
  }

  const title = `${post.seoTitle ?? post.title} | ${PHONE_NUMBER}`;
  const contact = `للتواصل ${PHONE_NUMBER}`;
  const excerptLimit = 150 - contact.length - 1;
  const excerpt = post.excerpt.length > excerptLimit
    ? `${post.excerpt.slice(0, excerptLimit).replace(/\s+\S*$/, '')}…`
    : post.excerpt;
  const description = post.seoDescription ?? `${excerpt} ${contact}`;

  return {
    title,
    description,
    keywords: post.keywords,
    alternates: {
      canonical: `https://www.shbookalmamlaka.com/blog/${post.slug}`,
    },
    robots: { index: true, follow: true },
    twitter: { card: 'summary_large_image', title, description, images: [post.image] },
    openGraph: {
      title,
      description,
      url: `https://www.shbookalmamlaka.com/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? articleUpdatedAt,
      authors: [post.author],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ]
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  const heading = post.title.length + PHONE_NUMBER.length + 3 <= 70
    ? post.title
    : post.seoTitle ?? post.title;
  const headline = `${heading} | ${PHONE_NUMBER}`;

  const termsForLinks = new Set(String(post.title).split(/[^\u0621-\u064A]+/).filter(word => word.length > 3));
  const suggestedReading = blogPosts
    .filter(item => item.slug !== post.slug)
    .map(item => ({ item, score: String(item.title).split(/[^\u0621-\u064A]+/).filter(word => termsForLinks.has(word)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return (
    <div className="bg-sand-light min-h-screen pb-20">
      {/* Breadcrumb Schema */}
      <script
        key="breadcrumb-post"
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
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://www.shbookalmamlaka.com/blog/${post.slug}`
              }
            ]
          })
        }}
      />
      
      {/* Article Schema */}
      <script
        key="article-post"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": headline,
            "description": post.excerpt,
            "image": `https://www.shbookalmamlaka.com${post.image}`,
            "mainEntityOfPage": `https://www.shbookalmamlaka.com/blog/${post.slug}`,
            "datePublished": post.date,
            "dateModified": post.updatedAt ?? articleUpdatedAt,
            "keywords": post.keywords.join(", "),
            "author": {
              "@type": "Organization",
              "name": post.author
            },
            "publisher": {
              "@type": "Organization",
              "name": "شبوك المملكة",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.shbookalmamlaka.com/images/logo.webp"
              }
            }
          })
        }}
      />

      {/* FAQ Schema if available */}
      {post.faq && post.faq.length > 0 && (
        <script
          key="faq-post"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify({
               "@context": "https://schema.org",
               "@type": "FAQPage",
               "mainEntity": post.faq.map(item => ({
                 "@type": "Question",
                 "name": item.question,
                 "acceptedAnswer": {
                   "@type": "Answer",
                   "text": item.answer
                 }
               }))
             })
          }}
        />
      )}

      {/* Header section with Image */}
      <div className="relative flex min-h-[26rem] md:min-h-[32rem] w-full items-end">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          className="object-cover" 
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-green-dark/80 backdrop-blur-sm mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-green-dark via-green-dark/60 to-transparent"></div>
        
        <div className="relative z-10 w-full px-5 py-8 md:p-10">
          <div className="max-w-4xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-gold-base hover:text-gold-light transition-colors mb-6 font-tajawal font-bold text-sm">
              <ArrowRight className="w-4 h-4" />
              العودة للمدونة
            </Link>
            
            <div className="flex flex-wrap items-center gap-4 text-sm font-cairo text-sand-light/80 mb-6">
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.date || '2026-06-01').toLocaleDateString('ar-SA')}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm">
                <User className="w-4 h-4" />
                <span>{post.author}</span>
              </div>
            </div>

            <h1 className="font-tajawal text-2xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
              {heading}{' | '}<bdi dir="ltr" className="inline-block text-[#c9dd8f]">{PHONE_NUMBER}</bdi>
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-12 md:mt-16">
        {/* Main Content using Prosemirror-like typography */}
        <article 
          className="prose prose-lg prose-headings:font-tajawal prose-headings:font-bold prose-headings:text-green-dark prose-a:text-gold-dark hover:prose-a:text-green-dark prose-p:font-cairo prose-p:text-iron prose-p:leading-relaxed prose-li:font-cairo prose-ul:font-cairo prose-strong:text-green-dark max-w-none bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-sand-alt mb-16"
        >
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
          <p className="mt-8 border-t border-sand-alt pt-5">
            للاستفسار أو طلب عرض سعر، اتصل بشبوك المملكة على{' '}
            <a href={`tel:${PHONE_NUMBER}`} dir="ltr" className="font-bold">{PHONE_NUMBER}</a>.
          </p>
        {suggestedReading.length > 0 && (
          <nav aria-label="مقالات إضافية" className="my-8 border-t pt-6">
            <h2 className="mb-4 text-xl font-bold">اقرأ أيضًا</h2>
            <ul className="space-y-3">{suggestedReading.map(({ item }) => (
              <li key={item.slug}><Link className="underline underline-offset-4" href={'/blog/' + item.slug}>{item.title}</Link></li>
            ))}</ul>
          </nav>
        )}
      </article>

        {/* FAQs Section */}
        {post.faq && post.faq.length > 0 && (
          <div className="mb-16">
            <h2 id="faq-section" className="font-tajawal text-3xl font-black text-green-dark mb-8 text-center scroll-mt-24">أسئلة شائعة عن {post.seoTitle}</h2>
            <div className="space-y-4">
              {post.faq.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-sand-alt shadow-sm">
                  <h3 className="font-tajawal text-xl font-bold text-green-dark mb-3 flex items-start gap-2">
                    <span className="text-gold-base text-2xl leading-none mt-1">•</span>
                    {item.question}
                  </h3>
                  <p className="font-cairo text-iron leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Keywords Tags */}
        <div className="flex flex-wrap items-center gap-3 mb-16 pt-8 border-t border-sand-alt">
          <Tag className="w-5 h-5 text-iron/50" />
          {post.keywords.map((kw, idx) => (
            <span key={idx} className="px-4 py-1.5 bg-sand-alt/50 text-green-dark font-cairo text-sm rounded-full">
              {kw}
            </span>
          ))}
        </div>
      </div>

      <CTASection />
    </div>
  );
}

