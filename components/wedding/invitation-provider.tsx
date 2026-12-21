'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { createFileMusic, createSynthMusic, type MusicEngine } from '@/lib/ambient-music'
import { weddingConfig } from '@/lib/wedding-config'

interface InvitationState {
  opened: boolean
  muted: boolean
  musicStarted: boolean
  openInvitation: () => void
  toggleMuted: () => void
}

const InvitationContext = createContext<InvitationState | null>(null)

export function useInvitation() {
  const value = useContext(InvitationContext)
  if (!value) throw new Error('useInvitation must be used within InvitationProvider')
  return value
}

export function InvitationProvider({ children }: { children: React.ReactNode }) {
  const [opened, setOpened] = useState(false)
  const [muted, setMuted] = useState(false)
  const [musicStarted, setMusicStarted] = useState(false)
  const engineRef = useRef<MusicEngine | null>(null)

  const openInvitation = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = weddingConfig.music.src ? createFileMusic(weddingConfig.music.src) : createSynthMusic()
      engineRef.current
        .start()
        .then(() => setMusicStarted(true))
        .catch(() => setMusicStarted(false))
    }
    setOpened(true)
  }, [])

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev
      engineRef.current?.setMuted(next)
      return next
    })
  }, [])

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [opened])

  useEffect(() => () => engineRef.current?.dispose(), [])

  const value = useMemo(
    () => ({ opened, muted, musicStarted, openInvitation, toggleMuted }),
    [opened, muted, musicStarted, openInvitation, toggleMuted],
  )

  return <InvitationContext.Provider value={value}>{children}</InvitationContext.Provider>
}

export function InvitationContent({ children }: { children: React.ReactNode }) {
  const { opened } = useInvitation()
  return (
    <div inert={!opened} aria-hidden={!opened}>
      {children}
    </div>
  )
}
