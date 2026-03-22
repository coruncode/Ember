'use client'

import { CompatibilityScore } from '@/components/compatibility-score'
import { ReportDialog } from '@/components/report-dialog'
import { Section } from '@/components/ui'
import { VerificationBadge } from '@/components/verification-badge'
import { useApp } from '@/lib/context'
import { useParams } from 'next/navigation'

export default function UserProfilePage() {
  const { id } = useParams<{ id: string }>()
  const { users } = useApp()
  const user = users.find((item) => item.id === id) ?? users[0]
  return <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]"><Section title={`${user.name}'s profile`} subtitle="Compatibility, prompts, and quick actions"><div className="grid gap-6 lg:grid-cols-[1fr_.9fr]"><div className="space-y-4"><div className="grid gap-3 sm:grid-cols-2">{user.photos.map((photo, index) => <div key={photo} className="flex aspect-[4/5] items-center justify-center rounded-[1rem] bg-gradient-to-br from-rose-200 to-pink-100 text-sm text-zinc-500">Photo {index + 1}</div>)}</div><p className="text-sm text-zinc-600 dark:text-zinc-300">{user.bio}</p><div className="flex flex-wrap gap-2">{user.interests.map((interest) => <span key={interest} className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-100">{interest}</span>)}</div></div><div className="space-y-4"><div className="flex items-center gap-3"><h2 className="text-3xl font-bold">{user.name}, {user.age}</h2><VerificationBadge level={user.verificationLevel} /></div><p className="text-zinc-500">{user.location} · {user.pronouns} · {user.occupation}</p><CompatibilityScore score={user.compatibility} /><div className="flex flex-wrap gap-3"><button className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-3 text-sm font-semibold text-white">Like</button><button className="rounded-full border px-4 py-3 text-sm">Super Like</button><button className="rounded-full border px-4 py-3 text-sm">Message</button><button className="rounded-full border px-4 py-3 text-sm">Video Call</button></div>{user.prompts.map((prompt) => <div key={prompt.question} className="rounded-[1rem] border p-4"><p className="font-semibold">{prompt.question}</p><p className="mt-1 text-sm text-zinc-500">{prompt.answer}</p></div>)}</div></div></Section><div className="space-y-6"><Section title="Safety actions" subtitle="Quick moderation flows"><ReportDialog /></Section><Section title="Similar profiles" subtitle="Keep browsing"><div className="space-y-3 text-sm text-zinc-500"><p>• Priya — founder energy, 94% compatible</p><p>• Avery — artsy and outdoorsy, 89% compatible</p><p>• Cam — creative and curious, 86% compatible</p></div></Section></div></div>
}
