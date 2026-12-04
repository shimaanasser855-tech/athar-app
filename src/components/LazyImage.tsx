import { useState } from 'react'
import { useI18n } from '../lib/i18n'
import { images } from '../lib/images'
export default function LazyImage({ id, className = '' }: { id: string; className?: string }) {
  const { lang } = useI18n(); const [ok, setOk] = useState(false); const img = images[id]
  if (!img) return <div className={`bg-sky-cyan ${className}`} aria-hidden />
  return <img src={img.src} alt={img.alt[lang]} loading="lazy" onLoad={() => setOk(true)} className={`transition-opacity duration-500 ${ok ? 'opacity-100' : 'opacity-0'} ${className}`} />
}
