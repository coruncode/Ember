import Image from 'next/image'

export function UserAvatar({ src, alt, online = false, size = 48 }: { src: string; alt: string; online?: boolean; size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <Image src={src} alt={alt} width={size} height={size} className="rounded-full border border-white/20 bg-rose-100" />
      {online ? <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" /> : null}
    </div>
  )
}
