import { mediaUrl } from '@/lib/api'

export function Media({ src, className = '' }: { src: string; className?: string }) {
  if (!src) return null
  return <img className={`media ${className}`} src={mediaUrl(src)} alt="" draggable={false} />
}
