export function SafetyAlert({ title, description }: { title: string; description: string }) {
  return <div className="rounded-[1rem] border border-amber-200 bg-amber-50 p-4 text-sm dark:border-amber-500/30 dark:bg-amber-500/10"><p className="font-semibold">{title}</p><p className="mt-1 text-zinc-600 dark:text-zinc-300">{description}</p></div>
}
