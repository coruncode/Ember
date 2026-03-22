import Link from 'next/link'
import { Match, User } from '@/lib/types'
import { VerificationBadge } from '@/components/verification-badge'
import { UserAvatar } from '@/components/user-avatar'

export function MatchCard({ match, user }: { match: Match; user: User }) {
  return (
    <Link href={`/profile/${user.id}`} className="rounded-[1rem] border border-white/10 bg-white p-4 shadow-sm transition hover:-translate-y-1 dark:bg-zinc-900">
      <div className="flex items-center justify-between">
        <UserAvatar src={user.photos[0]} alt={user.name} online={user.online} size={64} />
        <VerificationBadge level={user.verificationLevel} />
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="text-lg font-semibold">{user.name}, {user.age}</h3>
        <p className="text-sm text-zinc-500">Matched {match.matchedAt}</p>
        <p className="text-sm font-medium text-rose-600">{user.compatibility}% compatible</p>
      </div>
    </Link>
  )
}
