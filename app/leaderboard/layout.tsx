import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Flag Quiz Leaderboard',
  'See the best flag quiz scores from players around the world, then take a quiz to join them.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
