'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useState } from 'react';
import imageAssets from '@/lib/image-assets.json';

const assets = imageAssets as Record<string, { src: string; width: number; height: number }>;

function localFallback(src: ImageProps['src']): string {
  const source = typeof src === 'string' ? decodeURI(src) : '';
  if (/مظلات/.test(source)) return '/images/car-shades.webp';
  if (/سواتر/.test(source)) return '/images/privacy-screens.webp';
  if (/هناجر|مستودعات/.test(source)) return '/images/warehouse.webp';
  if (/unsplash/.test(source)) return '/images/iron_welding.png';
  return '/images/fencing.webp';
}

/** Keep project photography, responsive optimization and stable intrinsic attributes. */
export default function SiteImage({ src, onError, fill, style, width, height, sizes, ...props }: ImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps['src'] | null>(null);
  const isRemote = typeof src === 'string' && /^https?:\/\//.test(src);
  const fallback = isRemote && failedSource === src;
  const selected = fallback ? localFallback(src) : src;
  const asset = typeof selected === 'string' ? assets[selected] : undefined;

  return (
    <NextImage
      {...props}
      src={asset?.src ?? selected}
      width={fill ? (asset?.width ?? 1200) : width}
      height={fill ? (asset?.height ?? 800) : height}
      sizes={sizes ?? (fill ? '(max-width: 768px) 100vw, 50vw' : undefined)}
      style={fill ? { position: 'absolute', inset: 0, width: '100%', height: '100%', ...style } : style}
      onError={(event) => {
        if (isRemote && !fallback) setFailedSource(src);
        onError?.(event);
      }}
    />
  );
}
