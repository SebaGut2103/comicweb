export type Category = {
  id: string
  name: string
  description: string
  count: number
  color: 'comic-red' | 'comic-yellow' | 'comic-blue'
  icon: string
}

export type Comic = {
  id: string
  title: string
  author: string
  price: number
  originalPrice?: number
  rating: number
  category: string
  image: string
  isNew?: boolean
  isBestseller?: boolean
  discount?: number
}

export type Slide = {
  id: string
  title: string
  tagline: string
  description: string
  badge: string
  color: 'comic-red' | 'comic-yellow' | 'comic-blue'
  bgColor: string
}

export const categories: Category[] = [
  {
    id: 'superheroes',
    name: 'Superhéroes',
    description: 'Las historias más épicas de tus héroes favoritos',
    count: 128,
    color: 'comic-red',
    icon: '🦸',
  },
  {
    id: 'manga',
    name: 'Manga',
    description: 'Aventuras japonesas con arte único',
    count: 86,
    color: 'comic-blue',
    icon: '🎌',
  },
  {
    id: 'indies',
    name: 'Indie',
    description: 'Cómics independientes con estilo único',
    count: 54,
    color: 'comic-yellow',
    icon: '🎨',
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Clásicos de los años dorados del cómic',
    count: 42,
    color: 'comic-red',
    icon: '📚',
  },
  {
    id: 'horror',
    name: 'Horror',
    description: 'Historias escalofriantes y de terror',
    count: 67,
    color: 'comic-blue',
    icon: '👻',
  },
  {
    id: 'sci-fi',
    name: 'Ciencia Ficción',
    description: 'Universos futuristas y tecnología avanzada',
    count: 93,
    color: 'comic-yellow',
    icon: '🚀',
  },
]

export const comics: Comic[] = [
  {
    id: 'spider-man-1',
    title: 'The Amazing Spider-Man #1',
    author: 'Stan Lee',
    price: 9.99,
    originalPrice: 12.99,
    rating: 4.8,
    category: 'Superhéroes',
    image: 'https://placehold.co/300x450/ef4444/ffffff?text=SPIDER',
    isBestseller: true,
  },
  {
    id: 'batman-1',
    title: 'Batman: Year One',
    author: 'Frank Miller',
    price: 14.99,
    rating: 4.9,
    category: 'Superhéroes',
    image: 'https://placehold.co/300x450/3b82f6/ffffff?text=BATMAN',
    isNew: true,
  },
  {
    id: 'akira-1',
    title: 'Akira Vol. 1',
    author: 'Katsuhiro Otomo',
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.7,
    category: 'Manga',
    image: 'https://placehold.co/300x450/facc15/000000?text=AKIRA',
    discount: 20,
  },
  {
    id: 'watchmen-1',
    title: 'Watchmen #1',
    author: 'Alan Moore',
    price: 15.99,
    rating: 4.9,
    category: 'Indie',
    image: 'https://placehold.co/300x450/ef4444/ffffff?text=WATCHMEN',
    isBestseller: true,
  },
  {
    id: 'superman-1',
    title: 'Superman Action Comics #1',
    author: 'Jerry Siegel',
    price: 29.99,
    rating: 4.6,
    category: 'Vintage',
    image: 'https://placehold.co/300x450/3b82f6/ffffff?text=SUPERMAN',
  },
  {
    id: 'dragon-ball-1',
    title: 'Dragon Ball Vol. 1',
    author: 'Akira Toriyama',
    price: 12.99,
    rating: 4.8,
    category: 'Manga',
    image: 'https://placehold.co/300x450/facc15/000000?text=DB',
    isNew: true,
  },
  {
    id: 'walking-dead-1',
    title: 'The Walking Dead #1',
    author: 'Robert Kirkman',
    price: 8.99,
    originalPrice: 10.99,
    rating: 4.5,
    category: 'Horror',
    image: 'https://placehold.co/300x450/ef4444/ffffff?text=WD',
    discount: 18,
  },
  {
    id: 'flash-1',
    title: 'The Flash #1',
    author: 'Geoff Johns',
    price: 7.99,
    rating: 4.4,
    category: 'Superhéroes',
    image: 'https://placehold.co/300x450/3b82f6/ffffff?text=FLASH',
  },
]

export const slides: Slide[] = [
  {
    id: 'slide-1',
    title: 'EXPLOSIÓN DE PODER',
    tagline: 'Nuevos lanzamientos llegaron',
    description: 'Descubre las últimas ediciones de tus héroes favoritos con arte vibrante y historias épicas.',
    badge: 'NUEVO',
    color: 'comic-red',
    bgColor: 'bg-comic-red',
  },
  {
    id: 'slide-2',
    title: 'AVENTURAS EN MARZO',
    tagline: 'Ofertas especiales',
    description: 'Aprovecha descuentos exclusivos en cómics seleccionados. Solo por tiempo limitado.',
    badge: 'HOT',
    color: 'comic-yellow',
    bgColor: 'bg-comic-yellow',
  },
  {
    id: 'slide-3',
    title: 'EDICIÓN LIMITADA',
    tagline: 'Coleccionables únicos',
    description: 'Portadas especiales que no encontrarás en ningún otro lugar.',
    badge: 'EXCLUSIVO',
    color: 'comic-blue',
    bgColor: 'bg-comic-blue',
  },
]