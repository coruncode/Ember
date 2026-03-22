import { AppSidebar } from '@/components/app-sidebar'
import { BottomNav } from '@/components/bottom-nav'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="ember-shell min-h-screen p-4 md:p-6">
      <div className="mx-auto flex max-w-[1400px] gap-6">
        <AppSidebar />
        <div className="min-w-0 flex-1 space-y-4 pb-24 lg:pb-4">
          <div className="flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-white/70 px-5 py-4 dark:bg-[#171717]"><p className="text-xl font-black text-rose-600">Ember</p><button className="rounded-full border px-4 py-2 text-sm">Notifications</button></div>
          {children}
        </div>
      </div>
      <BottomNav />
    </main>
  )
}
