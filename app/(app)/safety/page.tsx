import { SafetyAlert } from '@/components/safety-alert'
import { Section } from '@/components/ui'
import { safetyTips } from '@/lib/mock-data'

const quickActions = [
  'Safety score: 92',
  'Block someone',
  'Emergency contacts',
  'Friend lookout',
]

export default function SafetyPage() {
  return (
    <div className="space-y-6">
      <Section
        title="Safety Center"
        subtitle="Score, check-ins, guides, and moderation history"
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {quickActions.map((item) => (
            <div
              key={item}
              className="rounded-[1rem] border p-4 text-sm font-semibold"
            >
              {item}
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-6 xl:grid-cols-[1fr_.9fr]">
        <Section
          title="Safety guides"
          subtitle="Checklist, red flags, and mental health resources"
        >
          <div className="space-y-4">
            {safetyTips.map((tip) => (
              <SafetyAlert
                key={tip.title}
                title={tip.title}
                description={tip.description}
              />
            ))}
            <div className="rounded-[1rem] border p-4 text-sm">
              <p className="font-semibold">Date check-in setup</p>
              <p className="mt-1 text-zinc-500">
                Add an emergency contact, set a timer, and optionally share
                your live location during in-person dates.
              </p>
            </div>
          </div>
        </Section>

        <Section
          title="Recent safety activity"
          subtitle="Reports, blocks, and hotline resources"
        >
          <div className="space-y-3 text-sm text-zinc-500">
            <p>• Silent report draft saved after a video call.</p>
            <p>• 2 blocked accounts in the last 30 days.</p>
            <p>• Emergency numbers: 911, 988, local transit safety.</p>
          </div>
        </Section>
      </div>
    </div>
  )

export default function SafetyPage() {
  return <div className="space-y-6"><Section title="Safety Center" subtitle="Score, check-ins, guides, and moderation history"><div className="grid gap-4 lg:grid-cols-4">{['Safety score: 92', 'Block someone', 'Emergency contacts', 'Friend lookout'].map((item) => <div key={item} className="rounded-[1rem] border p-4 text-sm font-semibold">{item}</div>)}</div></Section><div className="grid gap-6 xl:grid-cols-[1fr_.9fr]"><Section title="Safety guides" subtitle="Checklist, red flags, and mental health resources"><div className="space-y-4">{safetyTips.map((tip) => <SafetyAlert key={tip.title} title={tip.title} description={tip.description} />)}<div className="rounded-[1rem] border p-4 text-sm"><p className="font-semibold">Date check-in setup</p><p className="mt-1 text-zinc-500">Add an emergency contact, set a timer, and optionally share your live location during in-person dates.</p></div></Section><Section title="Recent safety activity" subtitle="Reports, blocks, and hotline resources"><div className="space-y-3 text-sm text-zinc-500"><p>• Silent report draft saved after a video call.</p><p>• 2 blocked accounts in the last 30 days.</p><p>• Emergency numbers: 911, 988, local transit safety.</p></div></Section></div></div>
}
