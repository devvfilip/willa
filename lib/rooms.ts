export type Room = {
  slug: string
  title: string
  cardTitle: string
  bedsShort: string
  guests: number
  beds: string
  size: string
  summary: string
  description: string
  images: string[]
  kitchen: string[]
  bathroom: string[]
  amenities: string[]
}

const commonAmenities = ['Balkon', 'TV z płaskim ekranem', 'Wygłuszenie', 'Bezpłatne Wi-Fi', 'Pościel', 'Ogrzewanie', 'Czajnik elektryczny', 'Palenie zabronione', 'Ręczniki na życzenie']
const commonKitchen = ['Krzesełko do karmienia', 'Lodówka', 'Kuchenka mikrofalowa', 'Przybory kuchenne', 'Czajnik elektryczny', 'Piekarnik', 'Płyta kuchenna', 'Toster', 'Stół']
const commonBathroom = ['Prysznic', 'Toaleta', 'Papier toaletowy']

export const ROOMS: Room[] = [
  {
    slug: 'pokoj-dwuosobowy-malzenskie', title: 'Pokój 2-osobowy z łóżkiem małżeńskim', cardTitle: 'Pokój 2 os. z łóżkiem małżeńskim', bedsShort: '1 łóż.',
    guests: 2, beds: '1 łóżko małżeńskie', size: '15 m²',
    summary: 'Przytulny pokój dla dwóch osób, idealny na weekend we dwoje lub spokojny pobyt w górach.',
    description: 'Przytulny pokój dla dwóch osób, idealny na weekend we dwoje lub spokojny pobyt w górach. W pokoju: łóżko małżeńskie, łazienka, balkon, Wi-Fi, TV i czajnik elektryczny. Ręczniki na życzenie gościa.',
    images: ['/images/pokoje/dwuosobowy-malzenskie/pensjonat1.jpg', '/images/pokoje/dwuosobowy-malzenskie/pensjonat2.jpg'],
    kitchen: commonKitchen, bathroom: commonBathroom, amenities: ['Wspólna kuchnia', 'Prywatna łazienka', ...commonAmenities]
  },
  {
    slug: 'pokoj-dwuosobowy-osobne-lozka', title: 'Pokój 2-osobowy z osobnymi łóżkami', cardTitle: 'Pokój 2 os. z osobnymi łóżkami', bedsShort: '2 łóż.',
    guests: 2, beds: '2 oddzielne łóżka', size: '15 m²',
    summary: 'Przytulny pokój dla dwóch osób, idealny na weekend we dwoje lub spokojny pobyt w górach.',
    description: 'Przytulny pokój dla dwóch osób, idealny na weekend we dwoje lub spokojny pobyt w górach. W pokoju: dwa osobne łóżka, łazienka, balkon, Wi-Fi, TV i czajnik elektryczny. Ręczniki na życzenie gościa.',
    images: ['/images/pokoje/dwuosobowy-osobne-lozka/pensjonat12.jpg', '/images/pokoje/dwuosobowy-osobne-lozka/pensjonat14.jpg'],
    kitchen: commonKitchen, bathroom: commonBathroom, amenities: ['Wspólna kuchnia', 'Prywatna łazienka', ...commonAmenities]
  },
  {
    slug: 'pokoj-3-4-osobowy-sofa', title: 'Pokój 3 lub 4-osobowy z rozkładaną sofą', cardTitle: 'Pokój 3–4 os. z rozkładaną sofą', bedsShort: '3 łóż.',
    guests: 4, beds: 'Łóżka oraz rozkładana sofa', size: '20 m²',
    summary: 'Wygodna przestrzeń dla małej rodziny lub grupy przyjaciół.',
    description: 'Pokój dla 3 lub 4 osób z rozkładaną sofą, balkonem, telewizorem i odtwarzaczem CD. W pokoju znajduje się łazienka z prysznicem oraz czajnik. Goście mają dostęp do w pełni wyposażonej kuchni i jadalni.',
    images: ['/images/pokoje/3-4-osobowy-sofa/pensjonat22.jpg', '/images/pokoje/3-4-osobowy-sofa/pensjonat23.jpg'],
    kitchen: commonKitchen, bathroom: commonBathroom, amenities: ['Wspólna kuchnia', 'Prywatna łazienka', 'Sofa', ...commonAmenities]
  },
  {
    slug: 'pokoj-czteroosobowy', title: 'Pokój 4-osobowy', cardTitle: 'Pokój 4-osobowy', bedsShort: '4 łóż.',
    guests: 4, beds: '4 łóżka pojedyncze', size: '25 m²',
    summary: 'Najwięcej miejsca dla rodziny lub większej grupy.',
    description: 'Pokój czteroosobowy z balkonem, telewizorem i odtwarzaczem CD. W pokoju znajduje się łazienka z prysznicem oraz czajnik. Goście mają dostęp do pełni wyposażonej kuchni i jadalni.',
    images: ['/images/pokoje/czteroosobowy/pensjonat11.jpg', '/images/pokoje/czteroosobowy/pensjonat13.jpg', '/images/pokoje/czteroosobowy/pensjonat19.jpg'],
    kitchen: commonKitchen, bathroom: commonBathroom, amenities: ['Wspólna kuchnia', 'Prywatna łazienka', ...commonAmenities]
  },
]

export function getRoom(slug: string) {
  return ROOMS.find((room) => room.slug === slug)
}
