import { User } from '@/lib/types'
import { CompatibilityScore } from '@/components/compatibility-score'
import { VerificationBadge } from '@/components/verification-badge'
import { Pill } from '@/components/ui'
import Image from 'next/image'

export function ProfileCard({ user }: { user: User }) {
  return (
    <div className="overflow-hidden rounded-[1rem] border border-white/10 bg-white shadow-xl dark:bg-zinc-900">
      <div className="relative h-[420px] bg-gradient-to-br from-rose-200 to-pink-100 dark:from-zinc-800 dark:to-zinc-950">
        <Image src={user.photos[0]} alt={user.name} fill className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-3xl font-bold">{user.name}, {user.age}</h3>
                <VerificationBadge level={user.verificationLevel} />
              </div>
              <p className="text-sm text-white/80">{user.location} · {user.distance} miles away</p>
            </div>
            <CompatibilityScore score={user.compatibility} />
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <p className="text-sm text-zinc-600 dark:text-zinc-300">{user.bio}</p>
        <div className="flex flex-wrap gap-2">{user.interests.map((interest) => <Pill key={interest}>{interest}</Pill>)}</div>
      </div>
    </div>
  )
}
