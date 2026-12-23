'use client';

import { useState } from 'react';
import Image from '@/components/SiteImage';
import { ChevronLeft, Grid as GridIcon, Layers, ShieldCheck, Warehouse } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';

export default function DynamicGallery() {
  const [activeTab, setActiveTab] = useState<'الكل' | 'شبوك' | 'مظلات' | 'سواتر' | 'مستودعات'>('الكل');

  const categories = [
    { id: 'الكل', label: 'كافة الأعمال', icon: Layers },
    { id: 'شبوك', label: 'تركيب شبوك', icon: GridIcon },
    { id: 'مظلات', label: 'تركيب مظلات', icon: ShieldCheck },
    { id: 'سواتر', label: 'تركيب سواتر', icon: ShieldCheck },
    { id: 'مستودعات', label: 'هناجر ومستودعات', icon: Warehouse },
  ] as const;

  const projects = [
    { title: 'شبوك تسوير الأراضي', category: 'شبوك', image: '/images/fencing.webp' },
    { title: 'شبوك المزارع', category: 'شبوك', image: '/images/farm-fence.webp' },
    { title: 'مظلات مواقف السيارات', category: 'مظلات', image: '/images/car-shades.webp' },
    { title: 'تركيب هياكل المظلات', category: 'مظلات', image: '/images/shade-installation.webp' },
    { title: 'سواتر الخصوصية', category: 'سواتر', image: '/images/privacy-screens.webp' },
    { title: 'هناجر ومستودعات', category: 'مستودعات', image: '/images/warehouse.webp' },
  ];

  const filteredProjects = activeTab === 'الكل'
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <>
      {/* Tabs Filter Section */}
      <section className="py-12 bg-white border-b border-sand-alt sticky top-[80px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
          <div className="flex md:justify-center items-center gap-3 min-w-max pb-2 md:pb-0">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2.5 px-6 py-3.5 rounded-full font-tajawal font-black transition-all duration-300 relative text-lg ${
                    isSelected
                      ? 'bg-green-saudi text-white shadow-md'
                      : 'bg-sand-light text-green-dark hover:bg-sand-alt'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-gold-base' : 'text-green-saudi'}`} />
                  <span>{cat.label}</span>
                  {isSelected && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-saudi rotate-45 rounded-sm"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-right mb-10 border-r-4 border-gold-base pr-4">
          <h2 className="font-tajawal text-3xl font-black text-green-dark">
            أعمال فئة ({categories.find(c => c.id === activeTab)?.label})
          </h2>
          <p className="text-iron font-cairo mt-2 text-md">
            صور توضح أنواع الأعمال التي ننفذها
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-sand-alt"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand-light">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={idx < 6}
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/95 via-green-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8 text-right">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-4 py-1 bg-gold-base/10 text-gold-dark text-xs font-tajawal font-black rounded-full border border-gold-base/20">
                    {categories.find(c => c.id === item.category)?.label || item.category}
                  </span>
                </div>
                <h3 className="font-tajawal text-xl font-black text-green-dark group-hover:text-gold-base transition-colors duration-300 line-clamp-2 min-h-[3.5rem] leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a 
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`أرغب بالطلب والاستفسار عن مشروع مماثل لـ: ${item.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white hover:bg-gold-base text-green-dark hover:text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
                >
                  <ChevronLeft className="w-6 h-6" />
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-white rounded-3xl p-10 md:p-16 border border-sand-alt shadow-sm">
          <p className="text-green-dark font-tajawal font-black text-2xl lg:text-3xl mb-4">هل ترغب بتنفيذ مشروع يطابق هذه المواصفات القياسية؟</p>
          <p className="text-iron font-cairo text-lg mb-8 max-w-2xl mx-auto">فريقنا يسعده خدمتك أينما كنت في المملكة ويوفر لك خطة تسعير متكاملة ومجانية بالكامل.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-green-saudi text-white rounded-full font-tajawal font-black text-xl hover:bg-green-dark transition-all shadow-xl hover:shadow-2xl"
          >
            اطلب استفسار أو تسعير مشروعك عبر واتساب
          </a>
        </div>
      </section>
    </>
  );
}

