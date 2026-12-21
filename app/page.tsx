import { InvitationContent, InvitationProvider } from '@/components/wedding/invitation-provider'
import { EnvelopeIntro } from '@/components/wedding/envelope-intro'
import { FloatingPetals, MusicToggle } from '@/components/wedding/ambience'
import { Hero } from '@/components/wedding/hero'
import { Countdown } from '@/components/wedding/countdown'
import { Celebration } from '@/components/wedding/celebration'
import { ReceptionDetails } from '@/components/wedding/reception-details'
import { Couple } from '@/components/wedding/couple'
import { Gallery } from '@/components/wedding/gallery'
import { Family } from '@/components/wedding/family'
import { LocationRsvp } from '@/components/wedding/location-rsvp'
import { Footer } from '@/components/wedding/footer'

export default function Page() {
  return (
    <InvitationProvider>
      <EnvelopeIntro />
      <InvitationContent>
        <main>
          <Hero />
          <Countdown />
          <Celebration />
          <ReceptionDetails />
          <Couple />
          <Gallery />
          <Family />
          <LocationRsvp />
        </main>
        <Footer />
      </InvitationContent>
      <FloatingPetals />
      <MusicToggle />
    </InvitationProvider>
  )
}
