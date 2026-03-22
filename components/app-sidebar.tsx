'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserAvatar } from '@/components/user-avatar'
import { useApp } from '@/lib/context'
import { cn } from '@/components/ui'

const links = [
  ['Discover', '/discover'],
  ['Matches', '/matches'],
  ['Messages', '/messages'],
  ['Profile', '/profile'],
  ['Safety', '/safety'],
  ['Settings', '/settings'],
  ['Premium', '/premium'],
]

export function AppSidebar() {
  const pathname = usePathname()
  const { currentUser, conversations, matches } = useApp()
  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-6 rounded-[1.5rem] border border-white/10 bg-white/80 p-5 shadow-xl backdrop-blur lg:flex dark:bg-[#171717]">
      <div className="flex items-center gap-3">
        <UserAvatar src={currentUser.photos[0]} alt={currentUser.name} online />
        <div>
          <p className="font-semibold">{currentUser.name}</p>
          <p className="text-sm text-zinc-500">{currentUser.occupation}</p>
        </div>
      </div>
      <nav className="space-y-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className={cn('flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium', pathname.startsWith(href) ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white' : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800')}>
            <span>{label}</span>
            {label === 'Messages' ? <span>{conversations.length}</span> : null}
            {label === 'Matches' ? <span>{matches.filter((match) => match.newMatch).length}</span> : null}
          </Link>
        ))}
      </nav>
      <div className="mt-auto rounded-[1rem] bg-gradient-to-br from-rose-500 to-pink-500 p-4 text-white">
        <p className="text-sm font-semibold">Ember Elite</p>
        <p className="mt-1 text-sm text-white/80">See who liked you, use incognito, and unlock premium date tools.</p>
      </div>
    </aside>
  )
}
