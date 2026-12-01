'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { GALLERY, GALLERY_CATEGORIES, type GalleryCategory } from '@/lib/gallery'
import { ROOMS } from '@/lib/rooms'
import { RoomGallery } from '@/components/room-gallery'
import {
  ArrowDown,
  ArrowRight,
  Bath,
  BedDouble,
  Bike,
  Coffee,
  Check,
  ChevronLeft,
  Clock,
  ChevronRight,
  ExternalLink,
  House,
  Landmark,
  MapPin,
  Menu,
  Mountain,
  ParkingCircle,
  Phone,
  Snowflake,
  TreePine,
  Tv,
  Utensils,
  Users,
  Wifi,
  X,
  type LucideIcon,
} from 'lucide-react'

const amenities: Array<[LucideIcon, string]> = [
  [BedDouble, 'Pokoje z łazienkami, TV i balkonem'],
  [Utensils, 'Kompletnie wyposażony aneks kuchenny'],
  [ParkingCircle, 'Zamykany, bezpłatny parking'],
  [Snowflake, 'Narciarnia z suszarkami butów'],
  [TreePine, 'Duży ogród, altana i miejsce na ognisko'],
  [House, 'Multimedialna sala dla 40 osób'],
]

const HALL_PHOTOS = ['/images/sala/pensjonat4.jpg', '/images/sala/pensjonat5.jpg', '/images/sala/pensjonat6.jpg', '/images/sala/pensjonat7.jpg', '/images/sala/pensjonat28.jpg', '/images/sala/pensjonat29.jpg']

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeGallery, setActiveGallery] = useState<GalleryCategory>('Willa')
  const [galleryPaused, setGalleryPaused] = useState(false)
  const [galleryProgress, setGalleryProgress] = useState(0)
  const galleryRef = useRef<HTMLDivElement>(null)
  const filteredGallery = GALLERY.filter((item) => item.category === activeGallery)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery || galleryPaused || filteredGallery.length < 2) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const interval = window.setInterval(() => {
      const firstItem = gallery.firstElementChild
      if (!(firstItem instanceof HTMLElement)) return

      const styles = window.getComputedStyle(gallery)
      const gap = Number.parseFloat(styles.columnGap) || 0
      const step = firstItem.offsetWidth + gap
      const atEnd = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - step / 2
      gallery.scrollTo({ left: atEnd ? 0 : gallery.scrollLeft + step, behavior: 'smooth' })
    }, 3500)

    return () => window.clearInterval(interval)
  }, [activeGallery, filteredGallery.length, galleryPaused])

  const moveGallery = (direction: -1 | 1) => {
    const gallery = galleryRef.current
    const firstItem = gallery?.firstElementChild
    if (!(firstItem instanceof HTMLElement) || !gallery) return

    const gap = Number.parseFloat(window.getComputedStyle(gallery).columnGap) || 0
    gallery.scrollBy({ left: direction * (firstItem.offsetWidth + gap), behavior: 'smooth' })
  }

  return (
    <main>
      <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'}>
        <a href="#start" className="brand" onClick={() => setMenuOpen(false)}>
          <img className="brand-logo" src="/images/logo-bg.png" alt="Willa pod Pilskiem" />
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Główna nawigacja">
          <a href="#willa" onClick={() => setMenuOpen(false)}>Willa</a>
          <a href="#pokoje" onClick={() => setMenuOpen(false)}>Pokoje</a>
          <a href="#sala" onClick={() => setMenuOpen(false)}>Sala</a>
          <a href="#okolica" onClick={() => setMenuOpen(false)}>Okolica</a>
          <a href="#galeria" onClick={() => setMenuOpen(false)}>Galeria</a>
          <a href="#opinie" onClick={() => setMenuOpen(false)}>Opinie</a>
          <a href="#kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
        </nav>
        <a className="header-booking" href="#kontakt">Zarezerwuj pobyt <ArrowRight size={16} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Zamknij menu' : 'Otwórz menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>






      <section className="hero" id="start">
        <div className="hero-image" />
        <div className="hero-content page-width">
          <p className="eyebrow light">Rodzinny pensjonat w Korbielowie <span>•</span> od 1990 roku</p>
          <h1 className="hero-logo"><Image src="/images/logo-bg.png" alt="Willa pod Pilskiem" width={619} height={383} priority sizes="(max-width: 800px) 300px, 440px" /></h1>
          <p className="hero-copy">Górski wypoczynek z historią, spokojem i domową atmosferą. Zatrzymaj się u podnóża Pilska.</p>
          <div className="hero-actions">
            <a className="button button-accent" href="#pokoje">Sprawdź pokoje <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="tel:+48602174343"><Phone size={16} /> 602 174 343</a>
          </div>
        </div>
        <a href="#willa" className="scroll-hint"><ArrowDown size={16} /> Poznaj Willę pod Pilskiem</a>
        <div className="hero-stamp"><span>30+</span><small>lat gościnności<br />u podnóża Pilska</small></div>
      </section>

      <section className="quick-info page-width" aria-label="Najważniejsze informacje">
        <div><Clock size={20} /><span><small>Zameldowanie</small><strong>od 13:00</strong></span></div>
        <div><Clock size={20} /><span><small>Wymeldowanie</small><strong>do 10:00</strong></span></div>
        <div><ParkingCircle size={20} /><span><small>Parking</small><strong>bezpłatny, zamykany</strong></span></div>
        <div><Wifi size={20} /><span><small>Wi-Fi</small><strong>bezpłatne</strong></span></div>
      </section>

      <section className="intro section page-width" id="willa">
        <div className="intro-copy">
          <p className="eyebrow">O nas</p>
          <h2>Willa, która ma<br /><em>swoją historię.</em></h2>
          <p className="lead">Willa pod Pilskiem to miejsce szczególne, cieszące się dobrą opinią i wyjątkową gościnnością.</p>
          <p>Od 1990 roku jesteśmy w Korbielowie. Przez te wszystkie lata nasz dom zmieniał się razem z Wami, ale jedno pozostało bez zmian — otwartość i chęć, by nasi goście czuli się tutaj jak u siebie.</p>
          <a className="text-link" href="#historia">Poznaj naszą historię <ArrowRight size={16} /></a>
        </div>
        <div className="intro-visual">
          <div className="image-card intro-main-image" role="img" aria-label="Willa w górach" />
          <div className="image-card intro-small-image" role="img" aria-label="Zdjęcie Willi pod Pilskiem" />
          <div className="year-card"><span>od</span><strong>1990</strong><span>roku</span></div>
        </div>
      </section>

      <section className="rooms section" id="pokoje">
        <div className="page-width">
          <div className="section-heading rooms-heading">
            <div><p className="eyebrow">Zatrzymaj się na dłużej</p><h2>Pokoje, w których poczujesz<br /><em>się jak u siebie.</em></h2></div>
            <a className="text-link" href="#kontakt">Zapytaj o dostępność <ArrowRight size={16} /></a>
          </div>
          <div className="rooms-grid">
            {ROOMS.map((room) => (
              <article className="room-card" key={room.slug}>
                <Link className="room-image" href={`/pokoje/${room.slug}`} aria-label={`Zobacz ${room.title}`}>
                  <Image src={room.images[0]} alt={`${room.title} w Willi pod Pilskiem`} fill sizes="(max-width: 800px) 100vw, 33vw" />
                  <span className="room-photo-count">{room.images.length} {room.images.length < 5 ? 'zdjęcia' : 'zdjęć'}</span>
                </Link>
                <div className="room-info">
                  <div className="room-location"><MapPin size={14} /><span>Korbielów</span></div>
                  <h3>{room.cardTitle}</h3>
                  <p className="room-summary">{room.summary}</p>
                  <div className="room-meta">
                    <span><Users size={16} /> {room.guests} os.</span>
                    <span><BedDouble size={16} /> {room.bedsShort}</span>
                    <span><Bath size={16} /> 1 łaz.</span>
                  </div>
                  <ul className="room-amenities" aria-label="Udogodnienia">
                    <li><Wifi size={15} /> Wi-Fi</li>
                    <li><Tv size={15} /> TV</li>
                    <li><Utensils size={15} /> Kuchnia</li>
                    <li><ParkingCircle size={15} /> Parking</li>
                  </ul>
                  <div className="room-actions">
                    <Link className="room-card-link button button-dark" href={`/pokoje/${room.slug}`}>Zobacz pokój <ArrowRight size={16} /></Link>
                    <a className="room-ask-link" href="#kontakt">Zapytaj o termin</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hall section page-width" id="sala">
        <div className="hall-intro">
          <p className="eyebrow">Na spotkania i uroczystości</p>
          <h2>Sala integracyjno-<br /><em>szkoleniowa.</em></h2>
          <p>Nowoczesna, multimedialna sala dla 40 osób, przygotowana z myślą o szkoleniach, spotkaniach firmowych i rodzinnych imprezach. Jasne wnętrze z drewnianymi belkami i przestronną jadalnią.</p>
          <ul className="hall-points">
            <li>do 40 osób</li>
            <li>sprzęt multimedialny</li>
            <li>szkolenia, konferencje i imprezy</li>
          </ul>
          <a className="text-link" href="#kontakt">Zapytaj o termin <ArrowRight size={16} /></a>
        </div>
        <div className="hall-gallery">
          <RoomGallery photos={HALL_PHOTOS} title="Sala integracyjno-szkoleniowa" />
        </div>
      </section>

      <section className="story section" id="historia">
        <div className="page-width story-grid">
          <div className="story-heading"><p className="eyebrow">Nasza opowieść</p><h2>Dom budowany<br /><em>z sercem.</em></h2><div className="story-rule"><span>1983</span><i></i><span>2008</span><i></i><span>dziś</span></div><p className="story-intro">Każdy etap tej historii wyrastał z potrzeby stworzenia miejsca, do którego chce się wracać.</p></div>
          <div className="story-text"><p>W latach 1983–1987 realizowaliśmy swoje marzenie budując rodzinny dom w Korbielowie. Tradycja „Willi pod Pilskiem” sięga 1990 roku, kiedy to z myślą o chętnie odwiedzających nas przyjaciołach i znajomych przygotowaliśmy 3 pokoje gościnne.</p><p>W 2008 roku zakończyliśmy przebudowę obiektu. Podnieśliśmy standard pokoi gościnnych, zmieniając ich wygląd i wyposażenie. Biorąc pod uwagę różnorodność organizowanych u nas imprez do przygotowaliśmy nowoczesną salę integracyjno-szkoleniową.</p><p>Zapraszamy wszystkich na wypoczynek do Willi pod Pilskiem — latem na górskie wędrówki, zimą na narty, a przez cały rok na chwilę odpoczynku od codziennego pośpiechu. </p><p className="quote">„Dzisiaj Korbielów wygląda inaczej, ale nasza otwartość pozostała taka sama.”</p></div>
        </div>
      </section>

      <section className="offer section page-width">
        <div className="section-heading"><div><p className="eyebrow">Wszystko, czego potrzebujesz</p><h2>Wypoczywaj<br /><em>po swojemu.</em></h2></div><p className="section-note">Zadbaliśmy o to, aby w Willi pod Pilskiem czekało na Was wszystko, co sprawia, że górski wyjazd jest naprawdę udany.</p></div>
        <div className="offer-cards">
          {amenities.map(([Icon, text]) => (
            <div className="offer-card" key={text}>
              <span className="offer-card-icon"><Icon size={22} /></span>
              <span>{text}</span>
            </div>
          ))}
        </div>
        <div className="offer-extra">
          <div className="offer-extra-main">
            <h3>Dodatkowo dla gości</h3>
            <ul>
              <li><Check size={16} /> kuchenka elektryczna, mikrofalowa, lodówka i naczynia w aneksie kuchennym</li>
              <li><Check size={16} /> grill, ławki ogrodowe i leżaki</li>
              <li><Check size={16} /> plac zabaw dla dzieci</li>
            </ul>
          </div>
          <div className="offer-extra-note">
            <h3>Dodatkowe informacje</h3>
            <p>Cena noclegu zależy od długości pobytu oraz ilości osób w pokoju.</p>
            <a href="#kontakt">Zapytaj o cenę <ArrowRight size={15} /></a>
          </div>
        </div>
      </section>

      <section className="location section page-width" id="okolica">
        <div className="location-image" role="img" aria-label="Zimowe widoki z Pilska"></div>
        <div className="location-copy"><p className="eyebrow">Korbielów i okolica</p><h2>Góry zaczynają się<br /><em>tuż za progiem.</em></h2><p>Latem na górskie wędrówki, zimą na narty, a przez cały rok na chwilę odpoczynku od codziennego pośpiechu.</p><div className="location-list"><div><Mountain size={20} /><strong>Pilsko</strong><span>1557 m n.p.m.</span></div><div><Snowflake size={20} /><strong>Trasy narciarskie</strong><span>Ośrodek Pilsko</span></div><div><TreePine size={20} /><strong>Szlaki turystyczne</strong><span>Górskie ścieżki</span></div><div><Bike size={20} /><strong>Ścieżki rowerowe</strong><span>Trasy przez Korbielów</span></div></div></div>
      </section>

      <section className="gallery section page-width" id="galeria">
        <div className="section-heading"><div><p className="eyebrow">Nasze miejsce</p><h2>Chwile, do których<br /><em>chce się wracać.</em></h2></div><div className="gallery-tabs" role="tablist" aria-label="Kategorie galerii">{GALLERY_CATEGORIES.map((tab) => <button type="button" role="tab" aria-selected={activeGallery === tab} className={activeGallery === tab ? 'active' : ''} key={tab} onClick={() => { setActiveGallery(tab); setGalleryProgress(0); if (galleryRef.current) galleryRef.current.scrollTo({ left: 0 }) }}>{tab}</button>)}</div></div>
        <div className="gallery-carousel" onMouseEnter={() => setGalleryPaused(true)} onMouseLeave={() => setGalleryPaused(false)} onFocusCapture={() => setGalleryPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setGalleryPaused(false) }}>
          <div className="gallery-track" ref={galleryRef} onScroll={(event) => { const element = event.currentTarget; setGalleryProgress(element.scrollWidth <= element.clientWidth ? 0 : element.scrollLeft / (element.scrollWidth - element.clientWidth)) }}>
            {filteredGallery.map((item) => <div key={item.id} className="gallery-item" role="img" aria-label={item.alt} style={{ backgroundImage: `url(${item.image})` }} />)}
          </div>
          <div className="gallery-controls">
            <button type="button" className="gallery-arrow" aria-label="Poprzednie zdjęcia" onClick={() => moveGallery(-1)}><ChevronLeft size={20} /></button>
            <div className="gallery-progress" role="progressbar" aria-label="Postęp galerii" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(galleryProgress * 100)}><span style={{ transform: `scaleX(${Math.max(0.08, galleryProgress)})` }} /></div>
            <button type="button" className="gallery-arrow" aria-label="Następne zdjęcia" onClick={() => moveGallery(1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      </section>

      <section className="reviews section page-width" id="opinie">
        <a className="reviews-widget" href="https://www.booking.com/Share-mTQu04T" target="_blank" rel="noreferrer">
          <span className="reviews-logo"><img src="/Booking.com_Icon_2022.svg" alt="Booking.com" /></span>
          <span className="reviews-copy">
            <small>Opinie gości</small>
            <strong>Zobacz, co piszą o nas goście</strong>
            <span>Przeczytaj opinie osób, które już u nas wypoczywały, i sprawdź aktualną ocenę obiektu na Booking.com.</span>
          </span>
          <span className="reviews-cta">Zobacz opinie <ExternalLink size={15} /></span>
        </a>
      </section>

      <section className="contact section page-width" id="kontakt">
        <div className="contact-intro">
          <p className="eyebrow">Zaplanuj swój pobyt</p>
          <h2>Do zobaczenia<br /><em>w Korbielowie.</em></h2>
          <p>Jeśli macie pytania dotyczące pobytu, pokoi lub dostępnych terminów — skontaktujcie się z nami. Chętnie podpowiemy i pomożemy wybrać najlepszy pokój. Najprościej zarezerwować pobyt telefonicznie. Porozmawiamy, odpowiemy na pytania i potwierdzimy termin.</p>
        </div>
        <div className="contact-details">
          <div className="contact-info-group">
            <p className="contact-label">Dane kontaktowe</p>
            <strong>Krystyna i Czesław Malinowscy</strong>
            <div className="contact-links">
              <span><MapPin size={18} /> ul. Beskidzka 114, 34-335 Korbielów</span>
              <a href="tel:+48338636552"><Phone size={18} /> 33 863 65 52</a>
              <a href="tel:+48602174343"><Phone size={18} /> tel. kom. 602 174 343</a>
              <a href="mailto:malinowscy.noclegi@wp.pl"><Coffee size={18} /> malinowscy.noclegi@wp.pl</a>
            </div>
          </div>
          <div className="contact-bank">
            <p className="contact-label">Dane do przelewów</p>
            <strong>PKO BP</strong>
            <span className="bank-account"><Landmark size={18} /> 05 1140 2004 0000 3102 7555 5787</span>
          </div>
          <div className="contact-actions">
            <a className="contact-action" href="http://goo.gl/maps/fShkhxGhAao" target="_blank" rel="noreferrer"><MapPin size={18} /> Mapa Google <ExternalLink size={14} /></a>
            <a className="button button-booking" href="https://www.booking.com/Share-mTQu04T" target="_blank" rel="noreferrer">Zarezerwuj pobyt poprzez Booking.com <ExternalLink size={15} /></a>
          </div>
        </div>
        <div className="contact-map"><iframe title="Willa pod Pilskiem na mapie Google" src="https://www.google.com/maps?q=Willa+pod+Pilskiem,+Beskidzka+114,+34-335+Korbiel%C3%B3w&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>

      <div className="rd-mobile-bar home-mobile-bar">
        <a href="https://www.booking.com/Share-mTQu04T" className="button button-dark" target="_blank" rel="noreferrer">Booking.com</a>
        <a href="tel:+48602174343" className="button button-accent"><Phone size={15} /> Zadzwoń</a>
      </div>

      <footer className="footer home-footer"><div className="page-width home-footer-inner"><div className="home-footer-brand"><a href="#start" className="brand"><img className="brand-logo" src="/images/logo-bg.png" alt="Willa pod Pilskiem" /></a><p>Rodzinny pensjonat w Korbielowie od 1990 roku.</p></div><nav className="footer-nav" aria-label="Linki w stopce"><a href="#willa">Willa</a><a href="#pokoje">Pokoje</a><a href="#sala">Sala</a><a href="#okolica">Okolica</a><a href="#galeria">Galeria</a><a href="#opinie">Opinie</a><a href="#kontakt">Kontakt</a></nav><div className="footer-contact"><span>Zapraszamy do Korbielowa</span><a href="tel:+48602174343">602 174 343</a><a className="footer-booking" href="#kontakt">Zarezerwuj pobyt <ArrowRight size={15} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Willa pod Pilskiem</span><span>ul. Beskidzka 114 · Korbielów</span></div></div></footer>
    </main>
  )
}
