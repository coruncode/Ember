export function CompatibilityScore({ score }: { score: number }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-rose-200 bg-white text-sm font-bold text-rose-600 dark:border-rose-500/30 dark:bg-zinc-950">
      {score}%
    </div>
  )
}
