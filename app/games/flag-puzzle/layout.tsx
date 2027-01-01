import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Flag Puzzle Game',
  'Look at a flag for 3 seconds, then put its scrambled pieces back together. A free flag puzzle for kids.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
