import { NextResponse, type NextRequest } from 'next/server';

const replacements = [
  [/^\/wp-content\/uploads\/2025\/11\/تركيب-شبوك-المملكه-[1-9]\.jpg$/, '/images/fencing.webp'],
  [/^\/wp-content\/uploads\/2025\/09\/مقاول-مظلات-الشرقية-(?:1[3-9]|2[01])\.jpg$/, '/images/car-shades.webp'],
  [/^\/wp-content\/uploads\/2025\/09\/تركيب-سواتر-في-الشرقية(?:3[7-9]|4[0-267]|5[78]|60)\.jpg$/, '/images/privacy-screens.webp'],
  [/^\/wp-content\/uploads\/2025\/09\/هناجر-مستودعات-الدمام-(?:(?:[1-9]|1[0-2])\.jpg|[12]\.(?:jpeg|png|webp))$/, '/images/warehouse.webp'],
] as const;

export function middleware(request: NextRequest) {
  const source = request.nextUrl.searchParams.get('url');
  if (!source || !source.startsWith('https://')) return NextResponse.next();

  let url: URL;
  let path: string;
  try {
    url = new URL(source);
    path = decodeURIComponent(url.pathname);
  } catch {
    return NextResponse.next();
  }

  const replacement = url.hostname === 'moqawlatshubok.com'
    ? replacements.find(([pattern]) => pattern.test(path))?.[1]
    : url.hostname === 'images.unsplash.com' && path === '/photo-1504313393581-812738e624c1'
      ? '/images/iron_welding.png'
      : undefined;

  if (!replacement) return NextResponse.next();
  return NextResponse.redirect(new URL(replacement, request.url), 301);
}

export const config = { matcher: '/_next/image' };
