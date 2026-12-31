export const SISTER = { name: 'Star Explorer', url: 'https://star-explorer-nu.vercel.app/' }

const BIG_DIPPER = [[8, 18], [26, 24], [38, 31], [54, 37], [58, 56], [88, 60], [94, 38]]

function Stars() {
  const line = BIG_DIPPER.map(p => p.join(',')).join(' ')
  return (
    <svg viewBox="0 0 104 78" className="w-32 sm:w-40 shrink-0" aria-hidden>
      <polyline points={`${line} 54,37`} fill="none" stroke="#7da2ff" strokeWidth="1.5" />
      {BIG_DIPPER.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6" fill="#ffd700" opacity="0.18" />
          <circle cx={x} cy={y} r="2.8" fill="#fff4c2" />
        </g>
      ))}
    </svg>
  )
}

export function SisterCard() {
  return (
    <a
      href={SISTER.url}
      className="flex flex-col sm:flex-row items-center gap-5 mb-10 p-6 rounded-3xl bg-navy-800 border border-yellow-500/30 hover:border-yellow-500 text-center sm:text-left transition-all"
    >
      <Stars />
      <span className="flex-1">
        <span className="block font-fredoka text-2xl text-white">Now explore the stars!</span>
        <span className="block mt-1 text-white/80">Learn the constellations and find them in tonight’s sky on our sister site, Star Explorer.</span>
      </span>
      <span className="bg-yellow-500 text-navy-900 font-bold px-6 py-3 rounded-2xl whitespace-nowrap">Go to Star Explorer</span>
    </a>
  )
}
