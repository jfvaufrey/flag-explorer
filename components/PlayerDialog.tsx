'use client'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  const path = usePathname()
  const dialog = useRef<HTMLDialogElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const shareTouched = useRef(false)
  // A new key gives a fresh form, so a cancelled name or tick is never left behind.
  const [formKey, setFormKey] = useState(0)
  const { name, share, welcomed } = JSON.parse(useSyncExternalStore(subscribe, snapshot, serverSnapshot)) as { name: string; share: boolean; welcomed: boolean }
  const firstVisit = !welcomed
  // Let people read the privacy page before they answer the welcome window.
  const askName = firstVisit && path !== '/privacy'

  useEffect(() => {
    if (askName && !dialog.current?.open) dialog.current?.showModal()
  }, [askName])

  return (
    <dialog
      ref={dialog}
      id={DIALOG_ID}
      onClose={() => {
        markWelcomed()
        setFormKey(k => k + 1)
        shareTouched.current = false
      }}
      aria-labelledby="player-dialog-title"
      className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-3xl border border-white/15 bg-navy-800 p-7 text-white shadow-2xl backdrop:bg-navy-950/80"
    >
      <form
        ref={formRef}
        key={formKey}
        method="dialog"
        onSubmit={e => {
          const form = new FormData(e.currentTarget)
          const newName = String(form.get('name') ?? '').trim()
          setShareScores(newName, form.has('share'))
          setPlayerName(newName)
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
          onChange={e => {
            // Sharing is each player's own choice, so don't carry the last player's tick over to a new name.
            const box = formRef.current?.elements.namedItem('share') as HTMLInputElement | null
            if (box && !shareTouched.current) box.checked = getShareScores(e.target.value)
          }}
          className="w-full rounded-2xl border border-white/20 bg-navy-950 px-4 py-3 text-lg mb-4 outline-none focus:border-yellow-500"
        />
        <label className="flex items-start gap-3 mb-2 cursor-pointer">
          <input type="checkbox" name="share" onChange={() => { shareTouched.current = true }} key={`${name}-${share}`} defaultChecked={share} className="mt-1 w-5 h-5 shrink-0 accent-yellow-500" />
          <span>Show my nickname and best scores on the worldwide leaderboard. Everyone can see it.</span>
        </label>
        <p className="mb-5 pl-8 text-sm"><a href="/privacy" target="_blank" className="text-yellow-400 underline">What we save (privacy)</a></p>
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
