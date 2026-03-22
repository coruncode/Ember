'use client'

import { MatchCard } from '@/components/match-card'
import { Section } from '@/components/ui'
import { useApp } from '@/lib/context'

export default function MatchesPage() {
  const { matches, users } = useApp()
  return <Section title="Matches" subtitle="New Matches, Active Conversations, and Liked You"><div className="mb-5 flex flex-wrap gap-3 text-sm"><span className="rounded-full bg-rose-100 px-4 py-2 font-semibold text-rose-700 dark:bg-rose-500/20 dark:text-rose-100">New Matches</span><span className="rounded-full border px-4 py-2">Active Conversations</span><span className="rounded-full border px-4 py-2">Liked You (Premium)</span><span className="ml-auto rounded-full border px-4 py-2">Sort: Compatibility</span></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{matches.map((match) => { const user = users.find((item) => item.id === match.userId)!; return <MatchCard key={match.id} match={match} user={user} /> })}</div></Section>
}
