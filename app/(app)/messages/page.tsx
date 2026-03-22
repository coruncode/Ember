'use client'

import Link from 'next/link'
import { Section } from '@/components/ui'
import { UserAvatar } from '@/components/user-avatar'
import { useApp } from '@/lib/context'

export default function MessagesPage() {
  const { conversations, users, setActiveChatId } = useApp()
  return <Section title="Messages" subtitle="Search, unread filters, and archived conversations"><div className="mb-4 flex gap-3"><input className="flex-1 rounded-full border px-4 py-3" placeholder="Search conversations" /><button className="rounded-full border px-4 py-3 text-sm">Unread</button><button className="rounded-full border px-4 py-3 text-sm">Archived</button></div><div className="grid gap-4 lg:grid-cols-[320px_minmax(0,1fr)]"> <div className="space-y-3">{conversations.map((conversation) => { const user = users.find((item) => item.id === conversation.participantIds.find((id) => id !== 'self'))!; const lastMessage = conversation.messages.at(-1); return <Link key={conversation.id} href={`/messages/${conversation.id}`} onClick={() => setActiveChatId(conversation.id)} className="flex items-center gap-3 rounded-[1rem] border p-4"><UserAvatar src={user.photos[0]} alt={user.name} online={user.online} /><div className="min-w-0"><div className="flex items-center justify-between gap-2"><p className="font-semibold">{user.name}</p><span className="text-xs text-zinc-400">{lastMessage?.timestamp}</span></div><p className="truncate text-sm text-zinc-500">{lastMessage?.content}</p></div></Link> })}</div><div className="hidden rounded-[1rem] border border-dashed p-10 text-center text-sm text-zinc-500 lg:flex lg:items-center lg:justify-center">Select a conversation to open the split-view chat thread.</div></div></Section>
}
