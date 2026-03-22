export function VideoCallUI({ name }: { name: string }) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 p-6 text-white shadow-2xl">
      <div className="flex min-h-[520px] flex-col justify-between rounded-[1.25rem] border border-white/20 bg-black/20 p-6 backdrop-blur">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/70">Live video date</p>
            <h2 className="text-3xl font-bold">{name}</h2>
            <p className="mt-2 text-sm text-white/80">00:12:48 · Safety subtitle placeholder active</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-sm">Screenshot warning enabled</div>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
          <div className="flex min-h-[320px] items-center justify-center rounded-[1.25rem] border border-white/15 bg-black/25 text-center">
            <div>
              <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white/15 text-4xl font-bold">♥</div>
              <p className="text-xl font-semibold">Mutual consent confirmed</p>
              <p className="text-sm text-white/80">Prominent panic/report controls remain one tap away.</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[1rem] border border-white/15 bg-black/25 p-4">Self view</div>
            <div className="rounded-[1rem] border border-white/15 bg-black/25 p-4">Virtual backgrounds (Premium)</div>
            <div className="rounded-[1rem] border border-white/15 bg-black/25 p-4">Silent report ready</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['Mute', 'Camera', 'Report', 'Panic', 'End Call'].map((label) => <button key={label} className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold">{label}</button>)}
        </div>
      </div>
    </div>
  )
}
