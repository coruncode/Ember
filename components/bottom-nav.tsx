'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const tabs = [
  ['Discover', '/discover'],
  ['Matches', '/matches'],
  ['Messages', '/messages'],
  ['Profile', '/profile'],
  ['More', '/settings'],
]

export function BottomNav() {
  const pathname = usePathname()
  return (
    <div className="fixed inset-x-4 bottom-4 z-50 rounded-full border border-white/20 bg-white/90 p-2 shadow-2xl backdrop-blur lg:hidden dark:bg-zinc-900/90">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map(([label, href]) => <Link key={href} href={href} className={`rounded-full px-2 py-3 text-center text-xs font-semibold ${pathname.startsWith(href) ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white' : 'text-zinc-500'}`}>{label}</Link>)}
      </div>
    </div>
  )
}
