import type { MetadataRoute } from 'next'
import { regions } from '@/data/regions'

const paths = [
  '',
  ...regions.map(r => `/learn/${r.id}`),
  ...regions.map(r => `/quiz/${r.id}`),
  '/games',
  '/games/flag-match',
  '/games/speed-round',
  '/games/flag-puzzle',
  '/games/capital-dash',
  '/challenges',
  '/leaderboard',
  '/privacy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(path => ({ url: `https://flag-explorer.org${path}` }))
}
