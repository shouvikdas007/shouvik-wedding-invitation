export interface RsvpRecord {
  name: string
  phone: string
  attendees: number
  attending: boolean
  submittedAt: string
}

/**
 * Persistence boundary for RSVPs. Responses are currently only logged on the server.
 * To store them permanently, replace this body with a database insert
 * (e.g. Neon/Postgres: INSERT INTO rsvps (name, phone, attendees, attending, submitted_at) VALUES (...)).
 */
export async function saveRsvp(record: RsvpRecord): Promise<void> {
  console.log('[rsvp] received response', { attending: record.attending, attendees: record.attendees })
}
