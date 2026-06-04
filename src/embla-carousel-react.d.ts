declare module 'embla-carousel-react' {
  import { RefObject } from 'react'

  export type EmblaOptionsType = {
    loop?: boolean
    align?: 'start' | 'center' | 'end' | number
    draggable?: boolean
  }

  export type EmblaApi = {
    selectedScrollSnap(): number
    scrollNext(): void
    scrollPrev(): void
    scrollTo(index: number): void
    on(event: string, handler: () => void): void
    off(event: string, handler: () => void): void
  }

  const useEmblaCarousel: (options?: EmblaOptionsType) => [RefObject<HTMLDivElement>, EmblaApi | undefined]
  export default useEmblaCarousel
}
