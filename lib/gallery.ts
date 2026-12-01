export type GalleryCategory = 'Willa' | 'Pokoje' | 'Okolica'

export type GalleryItem = {
  id: string
  category: GalleryCategory
  image: string
  alt: string
}

// Edytuj tę listę, aby dodać, usunąć lub zmienić zdjęcia w galerii.
export const GALLERY: GalleryItem[] = [
  {
    id: 'willa-pensjonat91',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat91.jpg',
    alt: 'Willa pod Pilskiem w Korbielowie',
  },
  {
    id: 'willa-pensjonat87',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat87.jpg',
    alt: 'Willa pod Pilskiem - widok 2',
  },
  {
    id: 'willa-pensjonat61',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat61.jpg',
    alt: 'Willa pod Pilskiem - widok 3',
  },
  {
    id: 'willa-pensjonat54',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat54.jpg',
    alt: 'Willa pod Pilskiem - widok 4',
  },
  {
    id: 'willa-pensjonat51',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat51.jpg',
    alt: 'Willa pod Pilskiem - widok 5',
  },
  {
    id: 'willa-pensjonat45',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat45.jpg',
    alt: 'Willa pod Pilskiem - widok 6',
  },
  {
    id: 'willa-pensjonat31',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat31.jpg',
    alt: 'Willa pod Pilskiem - widok 7',
  },
  {
    id: 'willa-pensjonat26',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat26.jpg',
    alt: 'Willa pod Pilskiem - widok 8',
  },
  {
    id: 'willa-pensjonat5',
    category: 'Willa',
    image: '/images/zdjecia-domu/pensjonat5.jpg',
    alt: 'Willa pod Pilskiem - widok 9',
  },
  {
    id: 'stare-zdjecie-korbielowa',
    category: 'Okolica',
    image: '/images/zdjecia-domu/stare_zdj.jpg',
    alt: 'Historyczne zdjęcie Korbielowa',
  },
  {
    id: 'pilsko-zima',
    category: 'Okolica',
    image: '/images/widoki/widoki-zima3.jpg',
    alt: 'Zimowy widok z Pilska',
  },
  {
    id: 'okolica-pensjonat68',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat68.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 68',
  },
  {
    id: 'gory-zima',
    category: 'Okolica',
    image: '/images/widoki/widoki-zima2.jpg',
    alt: 'Widok na góry zimą',
  },
  {
    id: 'okolica-pensjonat69',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat69.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 69',
  },
  {
    id: 'okolice-zima',
    category: 'Okolica',
    image: '/images/okolice-zima.jpg',
    alt: 'Zimowa okolica Korbielowa',
  },
  {
    id: 'okolica-pensjonat70',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat70.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 70',
  },
  {
    id: 'okolice3',
    category: 'Okolica',
    image: '/images/okolice3.jpg',
    alt: 'Okolica Willi pod Pilskiem',
  },
  {
    id: 'okolica-pensjonat72',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat72.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 72',
  },
  {
    id: 'panorama-beskidow',
    category: 'Okolica',
    image: '/images/widoki/widoki-zima.jpg',
    alt: 'Panorama Beskidów zimą',
  },
  {
    id: 'okolica-pensjonat78',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat78.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 78',
  },
  {
    id: 'osniezone-gory',
    category: 'Okolica',
    image: '/images/widoki/widoki-zima3.jpg',
    alt: 'Ośnieżone góry',
  },
  {
    id: 'okolica-pensjonat79',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat79.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 79',
  },
  {
    id: 'zima-okolice-krzyz',
    category: 'Okolica',
    image: '/images/zima-okolice-krzyz.jpg',
    alt: 'Zimowy widok z krzyżem w okolicy Pilska',
  },
  {
    id: 'okolica-pensjonat82',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat82.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 82',
  },
  {
    id: 'okolica-pensjonat83',
    category: 'Okolica',
    image: '/images/galeria-okolica/pensjonat83.jpg',
    alt: 'Widok z okolicy Korbielowa - zdjęcie 83',
  },
  {
    id: 'pokoje-pensjonat1',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat1.jpg',
    alt: 'Pokój - zdjęcie 1',
  },
  {
    id: 'pokoje-pensjonat13',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat13.jpg',
    alt: 'Pokój - zdjęcie 13',
  },
  {
    id: 'pokoje-pensjonat18',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat18.jpg',
    alt: 'Pokój - zdjęcie 18',
  },
  {
    id: 'pokoje-pensjonat22',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat22.jpg',
    alt: 'Pokój - zdjęcie 22',
  },
  {
    id: 'pokoje-pensjonat21',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat21.jpg',
    alt: 'Pokój - zdjęcie 21',
  },
  {
    id: 'pokoje-pensjonat20',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat20.jpg',
    alt: 'Pokój - zdjęcie 20',
  },
  {
    id: 'pokoje-pensjonat19',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat19.jpg',
    alt: 'Pokój - zdjęcie 19',
  },
  {
    id: 'pokoje-pensjonat18-powtorzone',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat18.jpg',
    alt: 'Pokój - dodatkowe zdjęcie 18',
  },
  {
    id: 'pokoje-pensjonat16',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat16.jpg',
    alt: 'Pokój - zdjęcie 16',
  },
  {
    id: 'pokoje-pensjonat14',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat14.jpg',
    alt: 'Pokój - zdjęcie 14',
  },
  {
    id: 'pokoje-pensjonat12',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat12.jpg',
    alt: 'Pokój - zdjęcie 12',
  },
  {
    id: 'pokoje-pensjonat11',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat11.jpg',
    alt: 'Pokój - zdjęcie 11',
  },
  {
    id: 'pokoje-pensjonat10',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat10.jpg',
    alt: 'Pokój - zdjęcie 10',
  },
  {
    id: 'pokoje-pensjonat2',
    category: 'Pokoje',
    image: '/images/galeria-pokoje/pensjonat2.jpg',
    alt: 'Pokój - zdjęcie 2',
  },
  {
    id: 'willa-zima',
    category: 'Willa',
    image: '/images/zdjecia-domu/dom_sty2010.jpg',
    alt: 'Willa pod Pilskiem zimą',
  },
]

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Willa',
  'Pokoje',
  'Okolica',
]
