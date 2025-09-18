'use client';

import { Section, H2, Card, ButtonLink } from '../components/ui';
import { Headphones, MapPin, Music, Mic } from 'lucide-react';

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Hero with ribbons + disco ball as background ONLY (no text baked in) */}
      <section
        id="home"
        className="relative overflow-hidden"
        style={{
          backgroundImage: "url('/hero-bg-clean.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "right top",
          minHeight: "620px",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 pt-10 md:pt-20 pb-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-display text-5xl md:text-6xl text-ink mb-4">
              Silent Disco Rentals in Orange County & North SD
            </h1>
            <p className="text-lg md:text-xl text-ink/80 max-w-xl mb-6">
              Retro surf vibes, three music channels, and a dance floor that won’t upset the neighbors.
            </p>
            <div className="flex items-center gap-4">
              <ButtonLink href="#quote">Get a Free Quote</ButtonLink>
              <a href="#packages" className="text-ruby font-semibold no-underline">See Packages ↓</a>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <Section id="packages">
        <H2>Our Packages</H2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card>
            <Headphones className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">Pickup</h3>
            <p className="text-ink/80">Grab the full kit, quick 10-min demo, run the party yourself.</p>
          </Card>
          <Card>
            <MapPin className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">Delivery</h3>
            <p className="text-ink/80">We deliver, set up, and pick up next day. Easy & stress-free.</p>
          </Card>
          <Card>
            <Music className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">DJ Helper</h3>
            <p className="text-ink/80">Delivery + live walkthrough for your guests, on-site assistance for your event.</p>
          </Card>
          <Card>
            <Mic className="w-12 h-12 text-sunset mx-auto mb-4" />
            <h3 className="font-display text-2xl text-ink mb-2">DJ Pro</h3>
            <p className="text-ink/80">Full DJ/MC service, live requests, announcements, and crowd hype.</p>
          </Card>
        </div>
      </Section>
    </div>
  );
}
