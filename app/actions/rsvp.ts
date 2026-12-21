'use server'

import { saveRsvp, type RsvpRecord } from '@/lib/rsvp-store'
import { weddingConfig } from '@/lib/wedding-config'

export type RsvpField = 'name' | 'phone' | 'attendees' | 'attendance'

export interface RsvpState {
  status: 'idle' | 'success' | 'error'
  message: string
  errors: Partial<Record<RsvpField, string>>
  values?: Partial<Record<RsvpField, string>>
}

const PHONE_PATTERN = /^\+?[0-9][0-9\s-]{6,17}[0-9]$/

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  const raw = {
    name: String(formData.get('name') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    attendees: String(formData.get('attendees') ?? '').trim(),
    attendance: String(formData.get('attendance') ?? '').trim(),
  }

  const errors: RsvpState['errors'] = {}

  if (raw.name.length < 2 || raw.name.length > 80) errors.name = 'Please enter your full name (2–80 characters).'
  if (!PHONE_PATTERN.test(raw.phone)) errors.phone = 'Please enter a valid phone number.'
  if (raw.attendance !== 'attending' && raw.attendance !== 'declined') errors.attendance = 'Please let us know if you can attend.'

  const attendees = raw.attendance === 'declined' ? 0 : Number(raw.attendees)
  if (
    raw.attendance === 'attending' &&
    (!Number.isInteger(attendees) || attendees < 1 || attendees > weddingConfig.rsvp.maxAttendees)
  ) {
    errors.attendees = `Please choose between 1 and ${weddingConfig.rsvp.maxAttendees} guests.`
  }

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please review the highlighted fields.', errors, values: raw }
  }

  const record: RsvpRecord = {
    name: raw.name,
    phone: raw.phone,
    attendees,
    attending: raw.attendance === 'attending',
    submittedAt: new Date().toISOString(),
  }

  try {
    await saveRsvp(record)
  } catch {
    return { status: 'error', message: 'We could not save your response. Please try again shortly.', errors: {}, values: raw }
  }

  return {
    status: 'success',
    message: record.attending
      ? `Thank you, ${record.name}! We can't wait to celebrate with you.`
      : `Thank you for letting us know, ${record.name}. You will be missed.`,
    errors: {},
  }
}
