'use client'
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { getPlayerName, getShareScores, getWelcomed, markWelcomed, setPlayerName, setShareScores } from '@/lib/storage'

const DIALOG_ID = 'player-dialog'
export const openPlayerDialog = () => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.showModal()

const EVENTS = ['playerNameChanged', 'playerWelcomed', 'storage']
const subscribe = (onChange: () => void) => {
  EVENTS.forEach(e => window.addEventListener(e, onChange))
  return () => EVENTS.forEach(e => window.removeEventListener(e, onChange))
}
const snapshot = () => JSON.stringify({ name: getPlayerName() ?? '', share: getShareScores(), welcomed: getWelcomed() })
// On the server we can't know who is visiting, so the window stays closed.
const serverSnapshot = () => JSON.stringify({ name: '', share: false, welcomed: true })

/** Asks for a nickname on the first visit, and lets players change it later. */
export function PlayerDialog() {
  const dialog = useRef<HTMLDialogElement>(null)
  const { name, share, welcomed } = JSON.parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot)) as { name: string; share: boolean; welcomed: boolean }
  const firstVisit = !welcomed

  useEffect(() => {
    if (firstVisit && !dialog.current?.open) dialog.current?.showModal()
  }, [firstVisit])

  return (
    <dialog
      ref={dialog}
      id={DIALOG_ID}
      onClose={markWelcomed}
      aria-labelledby="player-dialog-title"
      className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-3xl border border-white/15 bg-navy-800 p-7 text-white shadow-2xl backdrop:bg-navy-950/80"
    >
      <form
        method="dialog"
        onSubmit={e => {
          const form = new FormData(e.currentTarget)
          setShareScores(form.has('share'))
          setPlayerName(String(form.get('name') ?? '').trim())
        }}
      >
        <h2 id="player-dialog-title" className="font-fredoka text-2xl mb-1">{firstVisit ? 'Welcome, explorer!' : 'Who is exploring?'}</h2>
        <label htmlFor="player-name" className="block text-white/75 mb-4">
          {firstVisit && 'What should we call you? '}Use a nickname, not your real name.
        </label>
        <input
          id="player-name"
          name="name"
          key={name}
          defaultValue={name}
          required={firstVisit}
          maxLength={20}
          autoComplete="off"
          className="w-full rounded-2xl border border-white/20 bg-navy-950 px-4 py-3 text-lg mb-4 outline-none focus:border-yellow-500"
        />
        <label className="flex items-start gap-3 mb-5 cursor-pointer">
          <input type="checkbox" name="share" key={`${name}-${share}`} defaultChecked={share} className="mt-1 w-5 h-5 shrink-0 accent-yellow-500" />
          <span>Show my nickname and best scores on the worldwide leaderboard. Everyone can see it.</span>
        </label>
        <div className="flex gap-3">
          <button type="submit" className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-navy-900 font-bold px-6 py-3 rounded-2xl transition-all active:scale-95">
            {firstVisit ? 'Start exploring' : 'Save'}
          </button>
          <button type="button" onClick={() => dialog.current?.close()} className="bg-white/10 hover:bg-white/20 font-bold px-6 py-3 rounded-2xl transition-all active:scale-95">
            {firstVisit ? 'Skip for now' : 'Cancel'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
