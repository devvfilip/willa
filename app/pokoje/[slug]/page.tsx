import { ArrowLeft, ArrowRight, Bath, BedDouble, Check, DoorOpen, ExternalLink, House, MapPin, Phone, Users, Utensils } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { ExpandList } from '@/components/expand-list'
import { RoomGallery } from '@/components/room-gallery'
import { getRoom, ROOMS } from '@/lib/rooms'

export function generateStaticParams() {
  return ROOMS.map((room) => ({ slug: room.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const room = getRoom((await params).slug)
  if (!room) return { title: 'Pokój | Willa pod Pilskiem' }
  const title = `${room.title} | Willa pod Pilskiem`
  const url = `/pokoje/${room.slug}`
  return {
    title,
    description: room.summary,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'pl_PL', url, siteName: 'Willa pod Pilskiem', title, description: room.summary, images: [{ url: room.images[0], alt: room.title }] },
    twitter: { card: 'summary_large_image', title, description: room.summary, images: [room.images[0]] },
  }
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const room = getRoom((await params).slug)
  if (!room) notFound()

  const roomPhotos = room.images.filter(Boolean)
  const roomFacts = [
    { label: 'Maksymalnie', value: `${room.guests} ${room.guests === 1 ? 'gość' : 'gości'}`, Icon: Users },
    { label: 'Łóżka', value: room.beds, Icon: BedDouble },
    { label: 'Pokoje', value: '1 pokój', Icon: DoorOpen },
    { label: 'Łazienka', value: '1 łazienka', Icon: Bath },
    { label: 'Kuchnia', value: room.amenities.some((item) => item.includes('Prywatna kuchnia')) ? 'Prywatna' : 'Wspólna', Icon: Utensils },
  ]

  const otherRooms = ROOMS.filter((r) => r.slug !== room.slug)

  return (
    <main className="room-detail-page rd">
      <section className="room-detail-cover" style={{ backgroundImage: `linear-gradient(0deg, rgba(20,31,25,.32), rgba(20,31,25,.08)), url(${room.images[0]})` }} aria-label={`Zdjęcie: ${room.title}`} />

      <section className="room-detail-summary page-width">
        <Link href="/#pokoje" className="room-back"><ArrowLeft size={15} /> Wszystkie pokoje</Link>
        <p className="room-detail-location">Willa pod Pilskiem <span>·</span> Korbielów</p>
        <h1>{room.title}</h1>
        <p className="room-detail-address"><MapPin size={16} /> ul. Beskidzka 114, Korbielów</p>
      </section>

      <nav className="room-detail-nav" aria-label="Nawigacja po szczegółach pokoju">
        <div className="page-width">
          <a href="#galeria">Galeria</a>
          <a href="#opis">Opis</a>
          <a href="#wyposazenie">Wyposażenie</a>
          <a href="#rezerwacja">Rezerwacja</a>
        </div>
      </nav>

      <section className="room-photo-section page-width" id="galeria" aria-label={`Galeria zdjęć: ${room.title}`}>
        <RoomGallery photos={roomPhotos} title={room.title} />
      </section>

      <div className="rd-layout page-width">
        <div className="rd-content">
          <section className="rd-card" id="opis">
            <h2>Opis pokoju</h2>
            <p className="rd-lead">{room.description}</p>
          </section>

          <section className="rd-facts" aria-label="Parametry pokoju">
            {roomFacts.map(({ label, value, Icon }) => (
              <div className="rd-fact" key={label}>
                <Icon size={20} />
                <div><small>{label}</small><strong>{value}</strong></div>
              </div>
            ))}
          </section>

          <section className="rd-card" id="wyposazenie">
            <h2>Wyposażenie</h2>
            <div className="rd-equipment">
              <div><h3><Utensils size={17} /> Kuchnia</h3><ExpandList items={room.kitchen} /></div>
              <div><h3><Bath size={17} /> Łazienka</h3><ExpandList items={room.bathroom} /></div>
              <div><h3><House size={17} /> Udogodnienia</h3><ExpandList items={room.amenities} /></div>
            </div>
          </section>
        </div>

        <aside className="rd-aside" id="rezerwacja">
          <div className="rd-booking">
            <p className="eyebrow">Zapraszamy do Korbielowa</p>
            <h2>Zapytaj o dostępność</h2>
            <p>Skontaktuj się z nami, aby ustalić termin pobytu.</p>
            <a href="https://www.booking.com/Share-mTQu04T" className="button button-dark booking-detail-button" target="_blank" rel="noreferrer"><img src="/Booking.com_Icon_2022.svg" alt="" className="booking-icon" /> Rezerwuj przez Booking.com <ExternalLink size={15} /></a>
            <a href="/#kontakt" className="button button-accent"><Phone size={16} /> Zadzwoń lub napisz <ArrowRight size={16} /></a>
          </div>
        </aside>
      </div>

      <section className="rd-others page-width" aria-label="Inne pokoje">
        <h2>Zobacz też inne pokoje</h2>
        <div className="rd-others-grid">
          {otherRooms.map((r) => (
            <Link key={r.slug} href={`/pokoje/${r.slug}`} className="rd-other">
              <span className="rd-other-img"><Image src={r.images[0]} alt={r.title} fill sizes="(max-width: 800px) 100vw, 33vw" /></span>
              <strong>{r.cardTitle}</strong>
              <span className="rd-other-meta">{r.guests} os. · {r.bedsShort}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="rd-mobile-bar">
        <a href="https://www.booking.com/Share-mTQu04T" className="button button-dark" target="_blank" rel="noreferrer">Booking.com</a>
        <a href="tel:+48602174343" className="button button-accent"><Phone size={15} /> Zadzwoń</a>
      </div>

      <footer className="footer room-detail-footer"><div className="page-width footer-inner"><span>© {new Date().getFullYear()} Willa pod Pilskiem</span><Link href="/">Wróć na stronę główną <ArrowRight size={15} /></Link></div></footer>
    </main>
  )
}
