'use client'

import { ChatBubble } from '@/components/chat-bubble'
import { VerificationBadge } from '@/components/verification-badge'
import { Section } from '@/components/ui'
import { UserAvatar } from '@/components/user-avatar'
import { useApp } from '@/lib/context'
import { useParams } from 'next/navigation'
import { useState } from 'react'

export default function MessageThreadPage() {
  const { id } = useParams<{ id: string }>()
  const { conversations, users, sendMessage } = useApp()
  const [draft, setDraft] = useState('')
  const conversation = conversations.find((item) => item.id === id) ?? conversations[0]
  const user = users.find((item) => item.id === conversation.participantIds.find((pid) => pid !== 'self'))!
  return <Section title="Chat thread" subtitle="Icebreakers, voice notes, GIFs, and safety controls"><div className="flex items-center justify-between gap-4 border-b pb-4"><div className="flex items-center gap-3"><UserAvatar src={user.photos[0]} alt={user.name} online={user.online} /><div><div className="flex items-center gap-2"><p className="font-semibold">{user.name}</p><VerificationBadge level={user.verificationLevel} /></div><p className="text-sm text-zinc-500">{user.online ? 'Online now' : user.lastActive}</p></div></div><div className="flex gap-2"><button className="rounded-full border px-4 py-2 text-sm">Video Call</button><button className="rounded-full border px-4 py-2 text-sm">Report</button></div></div><div className="my-4 rounded-[1rem] bg-amber-50 p-3 text-sm dark:bg-amber-500/10">Icebreakers: “What would your perfect city date look like?” · “What’s something you’re excited about this month?”</div><div className="space-y-3">{conversation.messages.map((message) => <ChatBubble key={message.id} message={message} own={message.senderId === 'self'} />)}<p className="text-sm text-zinc-400">{user.name} is typing...</p></div><div className="mt-5 flex gap-3"><input value={draft} onChange={(e) => setDraft(e.target.value)} className="flex-1 rounded-full border px-4 py-3" placeholder="Type a message" /><button className="rounded-full border px-4 py-3 text-sm">GIF</button><button className="rounded-full border px-4 py-3 text-sm">Voice</button><button className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-3 text-sm font-semibold text-white" onClick={() => { if (!draft) return; sendMessage(conversation.id, draft); setDraft('') }}>Send</button></div></Section>
}
