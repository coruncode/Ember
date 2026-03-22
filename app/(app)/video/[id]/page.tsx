'use client'

import { ReportDialog } from '@/components/report-dialog'
import { Section } from '@/components/ui'
import { VideoCallUI } from '@/components/video-call-ui'
import { useApp } from '@/lib/context'
import { useParams } from 'next/navigation'

export default function VideoPage() {
  const { id } = useParams<{ id: string }>()
  const { users } = useApp()
  const user = users.find((item) => item.id === id) ?? users[0]
  return <div className="space-y-6"><Section title="Pre-call consent" subtitle="Mutual agreement, verification check, and safety reminders"><div className="grid gap-4 lg:grid-cols-4">{['Consent required', `${user.verificationLevel} verified`, 'Safety tips shown', 'Waiting room countdown'].map((item) => <div key={item} className="rounded-[1rem] border p-4 text-sm">{item}</div>)}</div></Section><VideoCallUI name={user.name} /><div className="grid gap-6 lg:grid-cols-2"><Section title="Post-call feedback" subtitle="Rate the date and leave optional notes"><div className="space-y-3 text-sm"><p>⭐⭐⭐⭐☆</p><p>Feedback tags: Great conversation · Felt safe · Want to continue chatting · Silent report</p></div></Section><Section title="Moderation tools" subtitle="Prominent during and after every call"><ReportDialog /></Section></div></div>
}
