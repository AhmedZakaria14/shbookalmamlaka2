import Image from '@/components/SiteImage';
import Link from 'next/link';
import { 
  MapPin, Grid as GridIcon, ArrowLeft, Star, ShieldCheck, ChevronLeft, Quote, Hammer, Warehouse
} from 'lucide-react';
import ServicesGrid from '@/components/ServicesGrid';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <div className="font-cairo">
      <section className="home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-copy">
            <p className="home-service-area"><MapPin size={17} aria-hidden="true" /> نخدم 13 منطقة في المملكة</p>
            <h1>تركيب الشبوك والمظلات <span>وأعمال الحدادة</span></h1>
            <p className="home-intro">توريد وتركيب الشبوك المجلفنة والسواتر، وتجهيز الهناجر والمستودعات للمزارع والمنشآت التجارية والصناعية.</p>
            <div className="home-actions">
              <Link className="site-button site-button-primary" href="/contact">اطلب عرض سعر <ArrowLeft size={19} aria-hidden="true" /></Link>
              <Link className="site-button site-button-outline" href="/gallery">شاهد مشاريعنا</Link>
            </div>
          </div>
          <Link href="/gallery" className="home-feature">
            <Image src="/images/fencing.webp" alt="شبوك معدنية لحماية الأراضي" fill sizes="(max-width: 900px) 100vw, 55vw" priority className="object-cover" />
            <div className="home-feature-caption">
              <span><small>من معرض المشاريع</small>شبوك حماية الأراضي</span>
              <ArrowLeft size={23} aria-hidden="true" />
            </div>
          </Link>
        </div>
      </section>
      <div className="home-category-strip" aria-label="خدمات شبوك المملكة">
        <div>
          <Link href="/services"><GridIcon size={22} aria-hidden="true" /> تركيب الشبوك</Link>
          <Link href="/services"><ShieldCheck size={22} aria-hidden="true" /> المظلات والسواتر</Link>
          <Link href="/hadada-saudi"><Hammer size={22} aria-hidden="true" /> أعمال الحدادة</Link>
          <Link href="/services"><Warehouse size={22} aria-hidden="true" /> بناء المستودعات</Link>
        </div>
      </div>

      {/* Services Highlight */}
      <section className="py-16 lg:py-24 bg-sand-light relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="site-section-heading mb-9">
            <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-green-dark mb-4">خدمات التوريد والتركيب</h2>
            <p className="text-lg text-iron font-cairo">حلول معدنية للمزارع والمنازل والمنشآت التجارية.</p>
          </div>
          <ServicesGrid limit={4} />
          <div className="mt-8">
            <Link href="/services" className="site-button site-button-dark">
                مشاهدة كافة الخدمات
                <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="py-16 lg:py-24 bg-green-superdark text-white relative">
        <div className="max-w-7xl mx-auto px-4">
           <div className="flex flex-col md:flex-row justify-between md:items-end mb-9 gap-6">
            <div className="max-w-2xl text-right">
              <h2 className="font-tajawal text-3xl lg:text-4xl font-black text-white mb-4">من أعمالنا</h2>
              <p className="text-lg text-white/75 font-cairo">نماذج من أعمالنا المنفذة بدقة واحترافية في مختلف مدن ومناطق المملكة.</p>
            </div>
            <Link href="/gallery" className="site-button site-button-outline">
              جميع المشاريع
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr] gap-4">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-85 rounded-2xl overflow-hidden group shadow-lg" id="gallery-item-1">
                <Image src="https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-1.jpg" alt="مشروع تركيب شبوك حماية أراضي زراعية" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent flex items-end p-5 sm:p-8">
                    <h3 className="text-white font-tajawal font-black text-2xl" id="gallery-title-1">شبوك حماية أراضي زراعية - الرياض</h3>
                </div>
            </div>
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-85 rounded-2xl overflow-hidden group shadow-lg" id="gallery-item-2">
                <Image src="https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-13.jpg" alt="تنفيذ مظلات سيارات حديثة في السعودية" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent flex items-end p-5 sm:p-8">
                    <h3 className="text-white font-tajawal font-black text-2xl" id="gallery-title-2">مظلات مواقف سيارات للهيئات التجارية - جدة</h3>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-green-dark mb-4">شركاء النجاح</h2>
            <div className="h-1.5 w-24 bg-gold-base mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-iron font-cairo">آراء عملاء اعتززنا بخدمتهم في كبرى المشاريع</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'عبدالله التميمي', company: 'مشاريع التميمي', region: 'الرياض', text: 'أداء يفوق التوقعات في تنفيذ بناء مستودعات الشركة الإقليمية. دقة في المواعيد وجودة في الحديد المستخدم وتطبيق صارم لاشتراطات السلامة.' },
              { name: 'فهد العتيبي', company: 'مجموعة العتيبي', region: 'جدة', text: 'تم التعاقد معهم لتركيب مظلات لأسطول النقل الخاص بنا. الإنجاز كان سريعاً والمقاييس المعتمدة مطابقة تماماً لما تم الاتفاق عليه.' },
              { name: 'صالح الدوسري', company: 'مزارع الدوسري', region: 'الدمام', text: 'شبوك بمواصفات عالية جداً ومقاومة ممتازة لعوامل التعرية والرطوبة في المنطقة الشرقية. فريق عمل احترافي يستحق الثقة تماماً.' }
            ].map((review, idx) => (
              <div key={idx} className="bg-sand-light border border-sand-alt p-8 rounded-3xl relative shadow-sm hover:shadow-xl transition-all">
                <Quote className="absolute top-8 left-8 w-12 h-12 text-gold-base/10" />
                <div className="flex text-gold-base mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="font-cairo text-charcoal/80 mb-8 leading-loose tracking-wide min-h-24">&quot;{review.text}&quot;</p>
                <div className="flex items-center gap-4 pt-6 border-t border-sand-alt/60">
                  <div className="w-14 h-14 bg-green-saudi rounded-full flex items-center justify-center font-tajawal font-black text-2xl text-white">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-tajawal font-bold text-green-dark text-lg">{review.name}</h3>
                    <span className="text-xs font-bold text-gold-dark">{review.region}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="py-24 bg-sand-light border-y border-sand-alt relative">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
             <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-green-dark mb-4">الأسئلة الشائعة حول خدماتنا</h2>
             <div className="h-1.5 w-24 bg-gold-base mx-auto rounded-full mb-6"></div>
          </div>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-sand-alt">
               <h3 className="font-tajawal text-xl font-bold text-green-dark mb-3">هل تقدمون خدمات توفر الشبوك المجلفنة لمزارع ومناطق ذات رطوبة عالية مثل جدة؟</h3>
               <p className="text-iron font-cairo leading-relaxed">نعم بالتأكيد! بصفتنا أفضل مؤسسة شبوك بالمملكة، نوفر شبوك مجلفنة ذات طلاء مقاوم للصدأ والتي تناسب تماماً الأجواء ذات الرطوبة العالية في مدينة جدة أو المنطقة الشرقية. ولدينا أيضاً شبوك زراعية وحماية عقارية تناسب الطبيعة الجافة في مناطق مثل الرياض والقصيم.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-sand-alt">
               <h3 className="font-tajawal text-xl font-bold text-green-dark mb-3">ما هي أنواع المظلات وسواتر الحماية المتوفرة لديكم؟</h3>
               <p className="text-iron font-cairo leading-relaxed">نوفر تركيب مظلات سيارات قماش (PVC وبولي إيثيلين) ومظلات خشبية وحديدية. بالإضافة إلى تصميم السواتر الجدارية بمختلف السماكات والارتفاعات (شرائح، مجدول، لكسان شفافة).</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-sand-alt">
               <h3 className="font-tajawal text-xl font-bold text-green-dark mb-3">هل بناء المستودعات مطابق لاشتراطات الدفاع المدني؟</h3>
               <p className="text-iron font-cairo leading-relaxed">بكل تأكيد، نهتم بمتطلبات السلامة بشكل أولي. نقوم بتنفيذ مشاريع الهناجر والمستودعات بعوازل حرارية ومائية وبأبعاد حديدية مطابقة بالكامل لاشتراطات الدفاع المدني في جميع مناطق المملكة.</p>
            </div>
          </div>
        </div>
        <script
          key="faq-home-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "هل تقدمون خدمات توفر الشبوك المجلفنة لمزارع ومناطق ذات رطوبة عالية مثل جدة؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "نعم بالتأكيد! بصفتنا أفضل مؤسسة شبوك بالمملكة، نوفر شبوك مجلفنة ذات طلاء مقاوم للصدأ والتي تناسب تماماً الأجواء ذات الرطوبة العالية في مدينة جدة أو المنطقة الشرقية. ولدينا أيضاً شبوك زراعية وحماية عقارية تناسب الطبيعة الجافة في مناطق مثل الرياض والقصيم."
                  }
                },
                {
                  "@type": "Question",
                  "name": "ما هي أنواع المظلات وسواتر الحماية المتوفرة لديكم؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "نوفر تركيب مظلات سيارات قماش (PVC وبولي إيثيلين) ومظلات خشبية وحديدية. بالإضافة إلى تصميم السواتر الجدارية بمختلف السماكات والارتفاعات (شرائح، مجدول، لكسان شفافة)."
                  }
                },
                {
                  "@type": "Question",
                  "name": "هل بناء المستودعات مطابق لاشتراطات الدفاع المدني؟",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "بكل تأكيد، نهتم بمتطلبات السلامة بشكل أولي. نقوم بتنفيذ مشاريع الهناجر والمستودعات بعوازل حرارية ومائية وبأبعاد حديدية مطابقة بالكامل لاشتراطات الدفاع المدني في جميع مناطق المملكة."
                  }
                }
              ]
            })
          }}
        />
      </section>

      <CTASection />
    </div>
  );
}

