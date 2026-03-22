import { SubscriptionTier } from '@/lib/types'
import { cn } from '@/components/ui'

export function PricingCard({ tier, price, highlight = false, features }: { tier: SubscriptionTier; price: string; highlight?: boolean; features: string[] }) {
  return (
    <div className={cn('rounded-[1.25rem] border p-6 shadow-sm', highlight ? 'border-rose-400 bg-gradient-to-b from-rose-50 to-white dark:from-rose-500/10 dark:to-zinc-900' : 'border-white/10 bg-white dark:bg-zinc-900')}>
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold">{tier}</h3>
        {highlight ? <span className="rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white">Most Popular</span> : null}
      </div>
      <p className="mt-3 text-4xl font-bold">{price}</p>
      <ul className="mt-6 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">{features.map((feature) => <li key={feature}>• {feature}</li>)}</ul>
      <button className="mt-6 w-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-3 text-sm font-semibold text-white">Subscribe</button>
    </div>
  )
}
