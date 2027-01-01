import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy | Flag Explorer',
  description: 'What Flag Explorer saves, what it shares, and how to have something removed.',
  alternates: { canonical: '/privacy' },
}

const ISSUES = 'https://github.com/jfvaufrey/flag-explorer/issues/new'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-fredoka text-white text-2xl mb-2">{title}</h2>
      <div className="space-y-3 text-white/80 leading-relaxed [&_a]:text-yellow-400 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-fredoka text-white text-4xl">Privacy</h1>
      <p className="mt-1 text-white/70">Last updated: 1 January 2027</p>

      <div className="mt-6 rounded-3xl border border-white/15 bg-navy-800 p-6">
        <h2 className="font-fredoka text-white text-2xl mb-2">The short version</h2>
        <ul className="list-disc pl-6 space-y-1 text-white/85">
          <li>There are no accounts, no passwords and no adverts.</li>
          <li>Your progress stays in the browser on your device.</li>
          <li>Your nickname and scores go on the worldwide leaderboard only while the sharing box is ticked.</li>
          <li>Please use a nickname, never your real name.</li>
        </ul>
      </div>

      <Section title="What stays on your device">
        <p>Player names, lessons, badges, streaks, scores and your sharing choice. This is saved in your browser, and we can’t see it. To erase it, clear this site’s data in your browser settings.</p>
      </Section>

      <Section title="The worldwide leaderboard">
        <p>While the sharing box is ticked, we save your nickname, your score in each quiz, the region you played, and the date and time. Anyone can see the leaderboard. This is kept in a database run by Neon until it is removed.</p>
        <p>You can stop sharing at any time: open “Change player” and untick the box. That stops new scores, but scores already shared stay until you ask us to remove them.</p>
        <p>Before 31 December 2026, quiz scores were added for every player who had set a name. If you were already playing then, the box may still be ticked for you, so check it under “Change player”. If you would like an older score removed, please ask us.</p>
      </Section>

      <Section title="Counting visits">
        <p>We use Vercel Web Analytics and Speed Insights to see how many people visit and how fast pages load. They record things like the page, the site you came from, your approximate area (country, region and city), your type of device and browser, and loading times.</p>
        <p>It doesn’t use cookies, and we don’t send it nicknames or scores. Read more in <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s explanation</a>.</p>
      </Section>

      <Section title="Companies that help run this site">
        <p>Like every website, these services receive your internet (IP) address when your browser connects to them:</p>
        <ul>
          <li><a href="https://vercel.com/legal/privacy-notice">Vercel</a> hosts the site and counts visits.</li>
          <li><a href="https://flagcdn.com/">Flagcdn</a> provides the flag pictures.</li>
          <li><a href="https://www.jsdelivr.com/terms/privacy-policy">jsDelivr</a> provides the shapes for the world map.</li>
        </ul>
        <p><a href="https://neon.com/privacy-policy">Neon</a> stores the leaderboard. Your browser doesn’t connect to it directly.</p>
        <p>We don’t sell information about you.</p>
      </Section>

      <Section title="For parents and teachers">
        <p>Children can use everything here without sharing anything: leave the sharing box unticked, or choose “Skip for now”. Please help them pick a nickname that doesn’t give away who they are.</p>
      </Section>

      <Section title="Remove a score or ask a question">
        <p>A parent or teacher can <a href={ISSUES}>send us a request on GitHub</a>. It needs a free GitHub account, and everyone can read the message, so give only the nickname shown on the leaderboard. Never include a real name or other personal details.</p>
      </Section>

      <p className="mt-8 text-white/70">If this page changes, we’ll update the date at the top.</p>
    </div>
  )
}
