export function SwipeControls({ onNope, onSuperLike, onLike }: { onNope: () => void; onSuperLike: () => void; onLike: () => void }) {
  const button = 'flex h-14 w-14 items-center justify-center rounded-full border text-xl font-bold shadow-sm'
  return (
    <div className="flex items-center justify-center gap-4">
      <button className={`${button} border-red-200 text-red-500`} onClick={onNope}>✕</button>
      <button className={`${button} border-amber-200 text-amber-500`} onClick={onSuperLike}>★</button>
      <button className={`${button} border-rose-200 text-rose-500`} onClick={onLike}>♥</button>
    </div>
  )
}
