import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getRegionById, regions } from '@/data/regions'
import { pageMeta, placeName } from '@/lib/seo'
import { QuizClient } from './QuizClient'

type Props = { params: Promise<{ region: string }> }

// Any other address is a real "page not found"
export const dynamicParams = false
export const generateStaticParams = () => regions.map(r => ({ region: r.id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const region = getRegionById((await params).region)
  if (!region) return {}
  return pageMeta(
    `${region.name.replace(/^The /, '')} Flag Quiz`,
    `How well do you know the flags of ${placeName(region)}? Take a free flag quiz for kids and see how many stars you can earn.`,
  )
}

export default async function QuizPage({ params }: Props) {
  const { region } = await params
  if (!getRegionById(region)) notFound()
  return <QuizClient regionId={region} />
}
