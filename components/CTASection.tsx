import { PHONE_NUMBER, WHATSAPP_LINK } from '@/lib/constants';

export default function CTASection() {
  return (
    <section className="py-24 bg-pattern-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-green-superdark/80 to-transparent"></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-[3rem] shadow-2xl">
        <h2 className="font-tajawal text-4xl lg:text-5xl font-black text-white mb-6">لنبني معاً أساساً متيناً</h2>
        <p className="text-lg lg:text-xl text-sand-light font-cairo mb-10 max-w-2xl mx-auto leading-relaxed">فريقنا الهندسي والفني على استعداد لتلبية متطلبات مشاريعكم بكفاءة واقتدار. بادر بالتواصل للحصول على الاستشارة المجانية.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href={`${WHATSAPP_LINK}?text=${encodeURIComponent('مرحباً، أريد استشارة بخصوص خدماتكم.')}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 bg-green-saudi hover:bg-green-dark text-white font-tajawal font-bold text-xl flex items-center justify-center gap-3 rounded-full transition-all shadow-[0_8px_30px_rgb(0,108,53,0.4)]">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            تواصل عبر واتساب
          </a>
          <a href={`tel:${PHONE_NUMBER}`} className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white text-white hover:text-green-dark border border-white/20 hover:border-white font-tajawal font-bold text-xl flex items-center justify-center gap-3 rounded-full transition-all shadow-lg" dir="ltr">
            {PHONE_NUMBER}
          </a>
        </div>
      </div>
    </section>
  );
}
