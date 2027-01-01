import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Daily Flag Challenge and Badges',
  'A new 5-flag challenge every day. Build your streak and earn badges while you learn the flags of the world. Free for kids.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
