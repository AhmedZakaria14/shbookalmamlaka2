import { MetadataRoute } from 'next'
import { LOGO_URL } from '@/lib/constants'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'شبوك المملكة',
    short_name: 'شبوك المملكة',
    description: 'تركيب شبوك ومظلات وحدادة ومستودعات في جميع مناطق المملكة العربية السعودية',
    start_url: '/',
    display: 'standalone',
    background_color: '#F9F6F0',
    theme_color: '#006C35',
    icons: [
      {
        src: LOGO_URL,
        sizes: 'any',
        type: 'image/webp',
      },
      {
        src: '/images/icon-192.webp',
        sizes: '192x192',
        type: 'image/webp',
      },
      {
        src: '/images/icon-512.webp',
        sizes: '512x512',
        type: 'image/webp',
      }
    ],
  }
}

