import { pageMeta } from '@/lib/seo'

// The page itself runs in the browser, so its search title has to live here
export const metadata = pageMeta(
  'Flag Match: Memory Game',
  'Turn over the cards and match 8 flags with their countries in this free memory game for kids.',
)

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
