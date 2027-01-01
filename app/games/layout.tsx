import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Free Flag Games for Kids',
  'Learn flags by playing: a memory match, a 60-second speed round, a flag puzzle and a capital cities game. Free, with no account needed.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
