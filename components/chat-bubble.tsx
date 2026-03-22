import { Message } from '@/lib/types'
import { cn } from '@/components/ui'

export function ChatBubble({ message, own }: { message: Message; own: boolean }) {
  return (
    <div className={cn('max-w-[80%] rounded-[1rem] px-4 py-3 text-sm shadow-sm', own ? 'ml-auto bg-gradient-to-r from-rose-500 to-pink-500 text-white' : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100')}>
      <p>{message.content}</p>
      <p className={cn('mt-2 text-[11px]', own ? 'text-white/75' : 'text-zinc-500')}>{message.timestamp} {own ? '✓✓' : ''}</p>
    </div>
  )
}
