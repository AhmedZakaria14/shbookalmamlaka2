'use client';

import Image from '@/components/SiteImage';
import Link from 'next/link';
import { 
  Phone, MapPin, Grid as GridIcon, ArrowLeft, Star, CheckCircle2, ShieldCheck, Map, ChevronLeft, Quote
} from 'lucide-react';
import { motion } from 'motion/react';
import { PHONE_NUMBER, WHATSAPP_LINK, VISION_2030_LOGO_URL } from '@/lib/constants';
import ServicesGrid from '@/components/ServicesGrid';
import CTASection from '@/components/CTASection';
import ImageStack from '@/components/ImageStack';

export default function Home() {
  return (
    <div className="font-cairo">
      {/* Modern Hero Section */}
      <section className="relative pt-10 pb-20 lg:pt-20 lg:pb-28 bg-pattern overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          {/* Left Text */}
          <div className="flex-1 text-center lg:text-right">
            <div className="flex flex-col lg:flex-row items-center lg:items-end gap-6 mb-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-sand-alt shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-gold-base" />
                <span className="text-sm font-bold text-green-dark font-tajawal">الخيار الأول لأعمال الشبوك والمظلات بالمملكة</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative w-24 h-12 opacity-80"
              >
                <Image 
                  src={VISION_2030_LOGO_URL} 
                  alt="Saudi Vision 2030" 
                  fill 
                  sizes="(max-width: 768px) 96px, 96px"
                  priority
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-tajawal text-[2.75rem] lg:text-6xl xl:text-[4.5rem] font-black tracking-tight text-green-dark leading-[1.15] mb-6"
            >
              أفضل <span className="text-gold-base">متخصص شبوك المملكة</span> <br/>
              لجميع أعمال المظلات والحدادة
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg lg:text-xl text-iron font-cairo font-medium mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              نقدم لك خدمات متكاملة في تركيب وتوريد الشبوك المجلفنة، المظلات، السواتر، وتجهيز الهناجر والمستودعات في 13 منطقة بالمملكة بتصاميم هندسية دقيقة لتحمل أصعب الظروف المناخية.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-green-saudi hover:bg-green-dark text-white font-tajawal font-bold text-lg flex items-center justify-center gap-3 rounded-full transition-all shadow-[0_8px_20px_0_rgba(0,108,53,0.3)] hover:-translate-y-0.5">
                <ShieldCheck className="w-6 h-6 text-gold-base" />
                تحصيل عرض سعر
              </Link>
              <Link href="/services" className="w-full sm:w-auto px-8 py-4 bg-white border border-sand-alt hover:border-gold-base text-charcoal hover:text-green-saudi font-tajawal font-bold text-lg flex items-center justify-center gap-3 rounded-full transition-all shadow-sm hover:shadow-md">
                استشكف خدماتنا
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>

          {/* Right Image Layout */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="flex-1 w-full relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-gold-base/20 to-green-saudi/5 rounded-[40px] flex items-center justify-center transform rotate-3"></div>
            
            <div className="relative w-full aspect-[4/5] lg:aspect-[4/4.5]">
              <ImageStack />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="relative z-20 -mt-10 max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-sand-alt p-6 lg:p-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { label: 'مشروع منجز', val: '+500', icon: ShieldCheck },
              { label: 'تغطية بالمملكة', val: '13 منطقة', icon: Map },
              { label: 'ضمان الجودة', val: '100%', icon: ShieldCheck },
              { label: 'تنفيذ دقيق', val: 'سرعة', icon: CheckCircle2 },
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <stat.icon className="w-8 h-8 text-gold-base mb-3 opacity-80" />
                <span className="font-tajawal text-3xl font-black text-green-dark mb-1">{stat.val}</span>
                <span className="font-cairo text-sm font-bold text-iron">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Highlight */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-green-dark mb-4">خدماتنا المتميزة</h2>
            <div className="h-1.5 w-24 bg-gold-base mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-iron font-cairo">نقدم باقة متكاملة من الحلول الإنشائية والمعدنية المصممة لتحمل أصعب الظروف.</p>
          </div>
          <ServicesGrid limit={4} />
          <div className="mt-16 text-center">
            <Link href="/services" className="inline-flex items-center gap-2 bg-green-saudi text-white px-10 py-4 rounded-full font-tajawal font-black hover:bg-green-dark transition-all shadow-md">
                مشاهدة كافة الخدمات
                <ChevronLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="py-24 bg-sand-alt relative">
        <div className="max-w-7xl mx-auto px-4">
           <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl text-right">
              <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-green-dark mb-4">معرض المشاريع</h2>
              <div className="h-1.5 w-24 bg-gold-base rounded-full mb-6"></div>
              <p className="text-lg text-iron font-cairo">نماذج من أعمالنا المنفذة بدقة واحترافية في مختلف مدن ومناطق المملكة.</p>
            </div>
            <Link href="/gallery" className="px-8 py-3 bg-white text-green-dark font-bold rounded-full border border-sand-alt shadow-sm hover:shadow-md transition-all font-cairo flex items-center gap-2">
              تصفح كامل السجل
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden group shadow-lg" id="gallery-item-1">
                <Image src="https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-1.jpg" alt="مشروع تركيب شبوك حماية أراضي زراعية" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/80 to-transparent flex items-end p-8">
                    <h3 className="text-white font-tajawal font-black text-2xl" id="gallery-title-1">شبوك حماية أراضي زراعية - الرياض</h3>
                </div>
            </div>
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden group shadow-lg" id="gallery-item-2">
                <Image src="https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-13.jpg" alt="تنفيذ مظلات سيارات حديثة في السعودية" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/80 to-transparent flex items-end p-8">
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
                <p className="font-cairo text-charcoal/80 mb-8 leading-loose tracking-wide h-[120px] overflow-hidden">&quot;{review.text}&quot;</p>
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

