'use client'

import { ProfileCard } from '@/components/profile-card'
import { SwipeControls } from '@/components/swipe-controls'
import { Section } from '@/components/ui'
import { useApp } from '@/lib/context'
import { useMemo, useState } from 'react'
import { toast } from 'sonner'

export default function DiscoverPage() {
  const { users } = useApp()
  const [index, setIndex] = useState(0)
  const [likes, setLikes] = useState(0)
  const profile = useMemo(() => users[index], [users, index])
  const advance = (action: string) => {
    if (action === 'like') {
      const nextLikes = likes + 1
      setLikes(nextLikes)
      if (nextLikes === 3) toast.success("It's a Match! Maya liked you too.")
    }
    setIndex((value) => value + 1)
  }
  return <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]"> <Section title="Filters" subtitle="Age, distance, interests, and verification"><div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-300"><p>Age range: 24–35</p><p>Distance: 25 miles</p><p>Looking for: Women + Non-binary</p><p>Verification: Level 2+</p><p>Interests: Coffee, travel, art</p></div></Section><Section title="Discovery" subtitle="Swipe through curated profiles.">{profile ? <div className="mx-auto max-w-xl space-y-5"><ProfileCard user={profile} /><SwipeControls onNope={() => advance('nope')} onSuperLike={() => advance('super')} onLike={() => advance('like')} /></div> : <div className="rounded-[1rem] border border-dashed p-10 text-center">No more profiles — adjust filters or come back later.</div>}</Section></div>
}
