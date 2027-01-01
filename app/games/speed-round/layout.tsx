import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Speed Round: 60-Second Flag Game',
  'How many flags can you name in 60 seconds? A fast, free flag game for kids.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
