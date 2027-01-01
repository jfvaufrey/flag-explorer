import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Capital Dash: Capital Cities Game',
  'Race the clock to match countries with their capital cities, and build your best streak. Free for kids.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
