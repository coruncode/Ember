import { PricingCard } from '@/components/pricing-card'
import { Pill, PrimaryLink, Section } from '@/components/ui'

export default function LandingPage() {
  return (
    <main className="ember-shell min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-[1400px] space-y-8">
        <header className="flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-white/70 px-6 py-4 backdrop-blur dark:bg-[#171717]">
          <div>
            <p className="text-2xl font-black tracking-tight text-rose-600">Ember</p>
            <p className="text-sm text-zinc-500">Find Your Spark</p>
          </div>
          <div className="flex gap-3"><PrimaryLink href="/login">Log in</PrimaryLink><PrimaryLink href="/signup">Sign up</PrimaryLink></div>
        </header>
        <section className="grid gap-6 rounded-[2rem] bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 p-8 text-white lg:grid-cols-[1.4fr_.8fr] lg:p-12">
          <div className="space-y-5">
            <Pill>Warm intros • verified chemistry • video-first safety</Pill>
            <h1 className="max-w-2xl text-5xl font-black tracking-tight">Find Your Spark with thoughtful discovery, safer dating, and premium connection tools.</h1>
            <p className="max-w-2xl text-lg text-white/85">Prototype every major Ember experience: swiping, profiles, chat, video dates, trust signals, safety check-ins, and monetization in one polished responsive flow.</p>
            <div className="flex flex-wrap gap-3"><PrimaryLink href="/signup">Start matching</PrimaryLink><PrimaryLink href="/verify">Explore verification</PrimaryLink></div>
          </div>
          <div className="rounded-[1.5rem] border border-white/20 bg-black/10 p-6 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Why Ember</p>
            <ul className="mt-4 space-y-4 text-sm text-white/90">
              <li>• Discovery stacks with compatibility scores and verification filters.</li>
              <li>• Built-in video date consent and rapid safety actions.</li>
              <li>• Premium monetization layer with blurred likes and virtual gifts.</li>
            </ul>
          </div>
        </section>
        <div className="grid gap-6 lg:grid-cols-3">
          {['Video Dating', 'Verified Profiles', 'Safety First'].map((feature) => <Section key={feature} title={feature} subtitle="Priority area ready for prototype review"><p className="text-sm text-zinc-600 dark:text-zinc-300">Responsive, card-based UI with warm gradients, high-trust indicators, and mobile-first flows.</p></Section>)}
        </div>
        <Section title="How Ember works" subtitle="A simple three-step journey from spark to safety."><div className="grid gap-4 md:grid-cols-3">{['Set up your profile', 'Swipe with confidence', 'Chat or video date safely'].map((step, index) => <div key={step} className="rounded-[1rem] bg-rose-50 p-5 dark:bg-zinc-800"><p className="text-sm font-semibold text-rose-600">Step {index + 1}</p><h3 className="mt-2 text-lg font-bold">{step}</h3></div>)}</div></Section>
        <Section title="Testimonials" subtitle="Mock social proof for the concept demo."><div className="grid gap-4 lg:grid-cols-3">{['“The trust badges made matching feel calmer.”', '“Video dates helped me screen for chemistry fast.”', '“The safety check-ins feel genuinely thoughtful.”'].map((quote) => <blockquote key={quote} className="rounded-[1rem] border border-dashed border-rose-200 p-5 text-sm italic">{quote}</blockquote>)}</div></Section>
        <Section title="Pricing preview" subtitle="Free, Premium, and Elite tiers with monetization hooks."><div className="grid gap-6 lg:grid-cols-3"><PricingCard tier="Free" price="$0" features={['Limited likes', 'Basic matching', 'Core safety tools']} /><PricingCard tier="Premium" price="$9.99/mo" highlight features={['See who liked you', 'Incognito mode', 'Unlimited rewinds']} /><PricingCard tier="Elite" price="$29.99/mo" features={['Priority placement', 'Advanced filters', 'VIP safety review']} /></div></Section>
        <footer className="pb-10 text-center text-sm text-zinc-500">Prototype routes: /login · /signup · /discover · /messages · /safety · /premium</footer>
      </div>
    </main>
  )
}
