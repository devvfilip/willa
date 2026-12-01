import { ROOMS } from '@/lib/rooms'
import type { MetadataRoute } from 'next'

const baseUrl = 'https://willapodpilskiem.pl'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...ROOMS.map((room) => ({ url: `${baseUrl}/pokoje/${room.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}