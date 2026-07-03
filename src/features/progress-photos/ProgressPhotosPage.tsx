import { useEffect, useMemo, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Camera } from 'lucide-react'
import { TopBar } from '@/components/layout/TopBar'
import { Chip } from '@/components/ui/Progress'
import { BeforeAfterSlider } from '@/components/shared/BeforeAfterSlider'
import { db } from '@/lib/db'
import { useProfile } from '@/lib/hooks/useProfile'
import { todayISO } from '@/lib/utils/date'
import { useToast } from '@/components/shared/Toast'

type Angle = 'front' | 'side' | 'back'
const ANGLES: { key: Angle; label: string }[] = [
  { key: 'front', label: 'Front' },
  { key: 'side', label: 'Side' },
  { key: 'back', label: 'Back' },
]

export default function ProgressPhotosPage() {
  const { currentDay } = useProfile()
  const [angle, setAngle] = useState<Angle>('front')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { show } = useToast()

  const photos = useLiveQuery(() => db.progressPhotos.where('angle').equals(angle).sortBy('day'), [angle]) ?? []

  const urls = useUrlsForPhotos(photos)

  const handleFile = async (file: File) => {
    await db.progressPhotos.add({ date: todayISO(), day: currentDay, angle, blob: file })
    show('Progress photo saved!', 'success')
  }

  const first = photos[0]
  const last = photos[photos.length - 1]

  return (
    <div>
      <TopBar title="Body Progress" showBack />
      <div className="px-4 pt-2 pb-6 flex flex-col gap-4">
        <div className="flex gap-2">
          {ANGLES.map((a) => (
            <Chip key={a.key} active={angle === a.key} onClick={() => setAngle(a.key)}>
              {a.label}
            </Chip>
          ))}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="user"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
            e.target.value = ''
          }}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="card border-dashed border-2 flex flex-col items-center justify-center gap-2 py-8 text-(--color-ink-muted)"
        >
          <Camera size={28} />
          <span className="text-sm font-semibold">Add {angle} photo — Day {currentDay}</span>
        </button>

        {first && last && first.id !== last.id && urls[first.id!] && urls[last.id!] && (
          <div>
            <p className="text-sm font-bold text-(--color-ink) mb-2">Before / After</p>
            <BeforeAfterSlider beforeUrl={urls[first.id!]} afterUrl={urls[last.id!]} />
          </div>
        )}

        {photos.length > 0 && (
          <div>
            <p className="text-sm font-bold text-(--color-ink) mb-2">All {angle} Photos</p>
            <div className="grid grid-cols-3 gap-2">
              {photos.map((p) => (
                <div key={p.id} className="relative aspect-[3/4] rounded-xl overflow-hidden bg-(--color-surface-muted)">
                  {urls[p.id!] && <img src={urls[p.id!]} className="w-full h-full object-cover" alt={`Day ${p.day}`} />}
                  <span className="absolute bottom-1 left-1 text-[9px] font-bold text-white bg-black/50 px-1.5 py-0.5 rounded-full">
                    Day {p.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {photos.length === 0 && (
          <p className="text-sm text-(--color-ink-muted) text-center py-4">
            No {angle} photos yet. Take one today to start your before/after comparison.
          </p>
        )}
      </div>
    </div>
  )
}

/** Creates and cleans up object URLs for a list of photos stored as Blobs in IndexedDB. */
function useUrlsForPhotos(photos: { id?: number; blob: Blob }[]) {
  const key = useMemo(() => photos.map((p) => p.id).join(','), [photos])

  const urls = useMemo(() => {
    const next: Record<number, string> = {}
    for (const p of photos) {
      if (p.id != null) next[p.id] = URL.createObjectURL(p.blob)
    }
    return next
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useEffect(() => {
    return () => {
      Object.values(urls).forEach((u) => URL.revokeObjectURL(u))
    }
  }, [urls])

  return urls
}
