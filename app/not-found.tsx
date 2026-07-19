import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-6xl font-black text-gold-base mb-4">404</h1>
      <h2 className="text-2xl font-tajawal font-bold text-green-dark mb-6">الصفحة غير موجودة</h2>
      <p className="text-gray-600 mb-8 max-w-md">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد تكون قد أزيلت أو تم تغيير رابطها.
      </p>
      <Link 
        href="/"
        className="bg-green-base text-white px-8 py-3 rounded-full font-bold hover:bg-green-dark transition-colors duration-300"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
}
