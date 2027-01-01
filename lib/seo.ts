import type { Metadata } from 'next'
import { flags } from '@/data/flags'
import type { Region } from '@/data/regions'

const SITE = 'Flag Explorer'

/** The title and description a page shows in search results and when its link is shared. */
export function pageMeta(name: string, description: string): Metadata {
  const title = `${name} | ${SITE}`
  return {
    title,
    description,
    openGraph: { title, description, url: './', siteName: SITE, type: 'website' },
  }
}

export const flagsIn = (region: Region) =>
  flags.filter(f => region.continents.includes(f.continent)).sort((a, b) => a.country.localeCompare(b.country))

/** The region's name inside a sentence: "the World", "the Americas", "Oceania". */
export const placeName = (region: Region) =>
  region.id === 'world' ? 'the World' : region.name.replace(/^The /, 'the ')
