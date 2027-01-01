import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRegionById, regions } from '@/data/regions'
import { flagsIn, pageMeta, placeName } from '@/lib/seo'
import { LearnClient } from './LearnClient'

type Props = { params: Promise<{ region: string }> }

// Any other address is a real "page not found"
export const dynamicParams = false
export const generateStaticParams = () => regions.map(r => ({ region: r.id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const region = getRegionById((await params).region)
  if (!region) return {}
  const list = flagsIn(region)
  const place = placeName(region)
  if (list.length === 1) {
    return pageMeta(`Flag of ${place}`, `Learn the flag of ${place} with a free picture lesson and a fun fact for kids.`)
  }
  const some = list.slice(0, 3).map(f => f.country).join(', ')
  return pageMeta(
    `Flags of ${place}: Learn All ${list.length}`,
    `See and learn all ${list.length} flags of ${place}, with country names and capitals: ${some} and more. Free picture lessons and quizzes for kids.`,
  )
}

export default async function LearnPage({ params }: Props) {
  const { region } = await params
  if (!getRegionById(region)) notFound()
  return <LearnClient regionId={region} />
}
