import { flags } from '@/data/flags'
import { getRegionById } from '@/data/regions'
import { calculateScore } from '@/lib/scoring'

const QUIZ_LENGTH = 20

export interface ScoreEntry { name: string; score: number; region: string; quiz_type: string }

/** Nicknames only: no links, email addresses or phone numbers. Returns null when a name can't be shown. */
export function cleanName(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const name = value.normalize('NFC').trim().replace(/\s+/g, ' ')
  if (!/^[\p{L}\p{M}\p{N} '’_-]{1,20}$/u.test(name) || !/[\p{L}\p{N}]/u.test(name)) return null
  if (name.replace(/\D/g, '').length > 5) return null
  return name
}

/** The score for a perfect quiz in a region, or 0 when there is no such quiz. */
export function maxScore(regionId: string): number {
  const region = getRegionById(regionId)
  if (!region) return 0
  const count = Math.min(QUIZ_LENGTH, flags.filter(f => region.continents.includes(f.continent)).length)
  return count ? calculateScore(count, count) : 0
}

/** Checks a score sent to the worldwide leaderboard. Returns null when it can't be accepted. */
export function checkEntry(body: unknown): ScoreEntry | null {
  if (!body || typeof body !== 'object') return null
  const { name: rawName, score, region = 'world', quiz_type = 'standard' } = body as Record<string, unknown>
  const name = cleanName(rawName)
  if (!name || typeof region !== 'string' || quiz_type !== 'standard') return null
  if (typeof score !== 'number' || !Number.isInteger(score) || score < 1 || score > maxScore(region)) return null
  return { name, score, region, quiz_type }
}
