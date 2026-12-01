'use client'

import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, House, X } from 'lucide-react'

export function RoomGallery({ photos, title }: { photos: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  const total = photos.length

  const go = useCallback((dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + total) % total)), [total])
  const close = useCallback(() => setOpen(null), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go, close])

  const visible = photos.slice(0, 5)
  const extra = total - 5
  const more = extra === 1 ? 'zdjęcie' : extra < 5 ? 'zdjęcia' : 'zdjęć'

  return (
    <>
      <div className={`room-detail-photo-grid room-detail-photo-grid-${Math.min(total, 5)}`}>
        {visible.map((image, index) => {
          const isMore = index === 4 && extra > 0
          return (
            <button
              type="button"
              key={image}
              className={`room-detail-photo${index === 0 ? ' room-detail-photo-main' : ''}${isMore ? ' room-detail-photo-more' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
              onClick={() => setOpen(index)}
              aria-label={isMore ? `Zobacz jeszcze ${extra} ${more}` : `Powiększ zdjęcie ${index + 1}: ${title}`}
            >
              {index === 0 && <span className="room-gallery-count"><House size={15} /> Galeria ({total})</span>}
              {isMore && <span className="room-gallery-more"><strong>+ {extra} {more}</strong><span>Zobacz więcej zdjęć</span></span>}
            </button>
          )
        })}
      </div>

      {open !== null && createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Galeria: ${title}`}
          onClick={close}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return
            const dx = e.changedTouches[0].clientX - touchX.current
            touchX.current = null
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
          }}
        >
          <button type="button" className="lightbox-close" onClick={close} aria-label="Zamknij"><X size={22} /></button>
          {total > 1 && <button type="button" className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Poprzednie zdjęcie"><ChevronLeft size={28} /></button>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="lightbox-img" src={photos[open]} alt={`${title} – zdjęcie ${open + 1} z ${total}`} onClick={(e) => e.stopPropagation()} />
          {total > 1 && <button type="button" className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Następne zdjęcie"><ChevronRight size={28} /></button>}
          <div className="lightbox-counter">{open + 1} / {total}</div>
        </div>,
        document.body
      )}
    </>
  )
}
