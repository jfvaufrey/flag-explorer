import { NextRequest, NextResponse } from 'next/server'
import { getGlobalLeaderboard, getRegionalLeaderboard, submitScore } from '@/lib/leaderboard'
import { checkEntry } from '@/lib/entry'

export async function GET(request: NextRequest) {
  const region = request.nextUrl.searchParams.get('region')
  const entries = region
    ? await getRegionalLeaderboard(region)
    : await getGlobalLeaderboard()
  return NextResponse.json(entries)
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (origin && URL.canParse(origin) && new URL(origin).host !== request.headers.get('host')) {
    return NextResponse.json({ error: 'Not allowed' }, { status: 403 })
  }
  const entry = checkEntry(await request.json().catch(() => null))
  if (!entry) {
    return NextResponse.json({ error: 'That score could not be saved' }, { status: 400 })
  }
  return NextResponse.json(await submitScore(entry), { status: 201 })
}
