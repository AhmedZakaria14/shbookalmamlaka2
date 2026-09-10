'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useState } from 'react';

function localFallback(src: ImageProps['src']): string {
  const source = typeof src === 'string' ? decodeURI(src) : '';
  if (/مظلات/.test(source)) return '/images/car-shades.webp';
  if (/سواتر/.test(source)) return '/images/privacy-screens.webp';
  if (/هناجر|مستودعات/.test(source)) return '/images/warehouse.webp';
  if (/unsplash/.test(source)) return '/images/iron_welding.png';
  return '/images/fencing.webp';
}

/** Keep existing project photography, with an on-site fallback for unavailable hosts. */
export default function SiteImage({ src, onError, ...props }: ImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps['src'] | null>(null);
  const isRemote = typeof src === 'string' && /^https?:\/\//.test(src);
  const fallback = isRemote && failedSource === src;

  return (
    <NextImage
      {...props}
      src={fallback ? localFallback(src) : src}
      onError={(event) => {
        if (isRemote && !fallback) setFailedSource(src);
        onError?.(event);
      }}
    />
  );
}
