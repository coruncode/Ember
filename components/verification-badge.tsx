import { VerificationLevel } from '@/lib/types'

export function VerificationBadge({ level }: { level: VerificationLevel }) {
  const styles: Record<VerificationLevel, string> = {
    None: 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
    'Level 1': 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200',
    'Level 2': 'bg-sky-200 text-sky-900 dark:bg-sky-500/30 dark:text-sky-100',
    'Level 3': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
    'Level 4': 'bg-emerald-200 text-emerald-900 dark:bg-emerald-500/30 dark:text-emerald-100',
  }
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles[level]}`}>{level}</span>
}
