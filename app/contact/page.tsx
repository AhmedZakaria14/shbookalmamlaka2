'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK, EMAIL, ADDRESS } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'تركيب شبوك',
    location: '',
    details: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSend = () => {
    const message = `مرحباً، أريد طلب خدمة جديدة:
الاسم: ${formData.name}
رقم الجوال: ${formData.phone}
نوع الخدمة: ${formData.service}
الموقع: ${formData.location}
تفاصيل الطلب: ${formData.details}`;
    
    window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-sand-light pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="font-tajawal text-5xl lg:text-7xl font-black text-green-dark mb-6">تواصل معنا</h1>
          <p className="text-xl font-cairo text-iron max-w-2xl mx-auto">نحن هنا للإجابة على استفساراتكم وتقديم الدعم الفني اللازم لمشاريعكم على مدار الساعة.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-sand-alt">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-saudi text-white rounded-xl flex items-center justify-center font-tajawal font-black">١</div>
                <h2 className="font-tajawal text-2xl font-black text-green-dark">اتصال مباشر</h2>
              </div>
              <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-sand-alt rounded-full flex items-center justify-center group-hover:bg-green-saudi group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className="block text-sm text-iron font-bold mb-1">الرقم الموحد</span>
                  <span className="text-xl font-black text-green-dark transition-colors group-hover:text-green-saudi" dir="ltr">{PHONE_NUMBER}</span>
                </div>
              </a>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-sand-alt">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-saudi text-white rounded-xl flex items-center justify-center font-tajawal font-black">٢</div>
                <h2 className="font-tajawal text-2xl font-black text-green-dark">واتساب</h2>
              </div>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] rounded-full flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className="block text-sm text-iron font-bold mb-1">المراسلة الفورية</span>
                  <span className="text-xl font-black text-green-dark transition-colors group-hover:text-green-saudi">ابدأ المحادثة الآن</span>
                </div>
              </a>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-sand-alt">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-green-saudi text-white rounded-xl flex items-center justify-center font-tajawal font-black">٣</div>
                <h2 className="font-tajawal text-2xl font-black text-green-dark">معلومات إضافية</h2>
              </div>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold-base shrink-0" />
                  <span className="font-cairo font-bold text-green-dark">{ADDRESS}</span>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-gold-base shrink-0" />
                  <span className="font-cairo font-bold text-green-dark">{EMAIL}</span>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-gold-base shrink-0" />
                  <span className="font-cairo font-bold text-green-dark text-sm">متاحون للرد: ٨ صباحاً - ١٠ مساءً</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 lg:p-16 rounded-[3rem] shadow-xl border border-sand-alt h-full">
              <h2 className="font-tajawal text-3xl font-black text-green-dark mb-10">أرسل طلبك وسنقوم بالرد فورا</h2>
              <form className="space-y-8" dir="rtl">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="font-tajawal font-bold text-green-dark pr-2">الاسم بالكامل</label>
                    <input name="name" type="text" value={formData.name} onChange={handleInputChange} placeholder="اكتب اسمك هنا..." className="w-full bg-sand-light border-2 border-sand-alt rounded-2xl p-4 focus:border-gold-base outline-none transition-all font-cairo" />
                  </div>
                  <div className="space-y-3">
                    <label className="font-tajawal font-bold text-green-dark pr-2">رقم الجوال</label>
                    <input name="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="05xxxxxxxx" className="w-full bg-sand-light border-2 border-sand-alt rounded-2xl p-4 focus:border-gold-base outline-none transition-all font-cairo" dir="ltr" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                        <label className="font-tajawal font-bold text-green-dark pr-2">نوع الخدمة المطلوبة</label>
                        <select name="service" value={formData.service} onChange={handleInputChange} className="w-full bg-sand-light border-2 border-sand-alt rounded-2xl p-4 focus:border-gold-base outline-none transition-all font-cairo appearance-none">
                            <option>تركيب شبوك</option>
                            <option>مظلات وسواتر</option>
                            <option>أعمال حدادة</option>
                            <option>بناء مستودعات</option>
                            <option>أخرى</option>
                        </select>
                    </div>
                    <div className="space-y-3">
                        <label className="font-tajawal font-bold text-green-dark pr-2">موقع المشروع</label>
                        <input name="location" type="text" value={formData.location} onChange={handleInputChange} placeholder="مثال: الرياض، حي..." className="w-full bg-sand-light border-2 border-sand-alt rounded-2xl p-4 focus:border-gold-base outline-none transition-all font-cairo" />
                    </div>
                </div>                
                <div className="space-y-3">
                  <label className="font-tajawal font-bold text-green-dark pr-2">تفاصيل الطلب</label>
                  <textarea name="details" rows={5} value={formData.details} onChange={handleInputChange} placeholder="اشرح لنا تفاصيل مشروعك..." className="w-full bg-sand-light border-2 border-sand-alt rounded-2xl p-4 focus:border-gold-base outline-none transition-all font-cairo resize-none"></textarea>
                </div>
                <button type="button" onClick={handleWhatsAppSend} className="w-full py-6 bg-green-saudi hover:bg-green-dark text-white rounded-2xl font-tajawal font-black text-2xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-4">
                  <Send className="w-6 h-6 rotate-180" />
                  إرسال الطلب
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

