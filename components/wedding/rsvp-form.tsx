'use client'

import { useActionState, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { submitRsvp, type RsvpState } from '@/app/actions/rsvp'
import { weddingConfig } from '@/lib/wedding-config'
import { cn } from '@/lib/utils'
import { Alpana } from './ornaments'

const initialState: RsvpState = { status: 'idle', message: '', errors: {} }

const inputClass =
  'w-full rounded-sm border border-gold/50 bg-ivory px-4 py-3 font-sans text-base text-maroon placeholder:text-maroon/40 transition-colors focus:border-wine focus:outline-none focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="font-sans text-sm text-destructive">
      {message}
    </p>
  )
}

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState)
  const [attendance, setAttendance] = useState<string>(state.values?.attendance ?? 'attending')
  const { maxAttendees, respondBy } = weddingConfig.rsvp

  return (
    <div className="relative flex h-full flex-col gap-8 rounded-sm border border-gold/60 bg-ivory p-6 md:p-10">
      <div className="flex flex-col gap-2">
        <p className="font-serif text-sm uppercase tracking-[0.35em] text-wine/70">Kindly Reply</p>
        <h3 className="font-serif text-4xl text-wine">RSVP</h3>
        <p className="font-serif text-lg italic text-muted-foreground">{respondBy}</p>
      </div>

      <AnimatePresence mode="wait">
        {state.status === 'success' ? (
          <motion.div
            key="success"
            role="status"
            className="flex flex-1 flex-col items-center justify-center gap-5 py-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="relative flex size-20 items-center justify-center text-gold">
              <Alpana rings={3} className="absolute inset-0" />
              <span className="relative flex size-10 items-center justify-center rounded-full bg-wine text-ivory">
                <Check className="size-5" aria-hidden="true" />
              </span>
            </span>
            <p className="text-pretty font-serif text-2xl text-wine">{state.message}</p>
            <p lang="bn" className="font-sans text-base text-muted-foreground">
              ধন্যবাদ
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" action={formAction} className="flex flex-col gap-5" noValidate exit={{ opacity: 0 }}>
            <div className="flex flex-col gap-2">
              <label htmlFor="rsvp-name" className="font-serif text-lg text-wine">
                Full name
              </label>
              <input
                id="rsvp-name"
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                defaultValue={state.values?.name}
                aria-invalid={Boolean(state.errors.name)}
                aria-describedby={state.errors.name ? 'rsvp-name-error' : undefined}
                className={inputClass}
                placeholder="Your name"
              />
              <FieldError id="rsvp-name-error" message={state.errors.name} />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="rsvp-phone" className="font-serif text-lg text-wine">
                Phone number
              </label>
              <input
                id="rsvp-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={20}
                defaultValue={state.values?.phone}
                aria-invalid={Boolean(state.errors.phone)}
                aria-describedby={state.errors.phone ? 'rsvp-phone-error' : undefined}
                className={inputClass}
                placeholder="+91 98765 43210"
              />
              <FieldError id="rsvp-phone-error" message={state.errors.phone} />
            </div>

            <fieldset className="flex flex-col gap-2" aria-describedby={state.errors.attendance ? 'rsvp-attendance-error' : undefined}>
              <legend className="mb-2 font-serif text-lg text-wine">Will you join us?</legend>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'attending', label: 'Joyfully accepts' },
                  { value: 'declined', label: 'Regretfully declines' },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      'flex cursor-pointer items-center justify-center rounded-sm border px-3 py-3 text-center font-serif text-base transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold',
                      attendance === option.value
                        ? 'border-wine bg-wine text-ivory'
                        : 'border-gold/50 text-wine hover:border-wine',
                    )}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value={option.value}
                      checked={attendance === option.value}
                      onChange={() => setAttendance(option.value)}
                      className="sr-only"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
              <FieldError id="rsvp-attendance-error" message={state.errors.attendance} />
            </fieldset>

            {attendance === 'attending' && (
              <div className="flex flex-col gap-2">
                <label htmlFor="rsvp-attendees" className="font-serif text-lg text-wine">
                  Number of guests
                </label>
                <select
                  id="rsvp-attendees"
                  name="attendees"
                  defaultValue={state.values?.attendees ?? '1'}
                  aria-invalid={Boolean(state.errors.attendees)}
                  aria-describedby={state.errors.attendees ? 'rsvp-attendees-error' : undefined}
                  className={inputClass}
                >
                  {Array.from({ length: maxAttendees }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
                <FieldError id="rsvp-attendees-error" message={state.errors.attendees} />
              </div>
            )}

            {state.status === 'error' && (
              <p role="alert" className="font-sans text-sm text-destructive">
                {state.message}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-wine px-8 py-4 font-serif text-base uppercase tracking-[0.3em] text-ivory transition-all duration-500 hover:bg-maroon hover:shadow-lg hover:shadow-wine/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:opacity-70"
            >
              {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {pending ? 'Sending' : 'Send Response'}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
