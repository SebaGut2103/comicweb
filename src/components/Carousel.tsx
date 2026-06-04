import { useEffect, useState, useCallback } from 'react'
import type { Slide } from '../data/comics'
import { Badge } from '../ui/Badge'

interface CarouselProps {
  slides: Slide[]
}

export function Carousel({ slides }: CarouselProps) {
  const [current, setCurrent] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [slides.length])

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (isHovered) return
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [isHovered, nextSlide])

  const slide = slides[current]

  const getBadgeVariant = (color: string) => {
    switch (color) {
      case 'comic-red': return 'primary' as const
      case 'comic-yellow': return 'secondary' as const
      case 'comic-blue': return 'accent' as const
      default: return 'primary' as const
    }
  }

  return (
    <section 
      className="relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative h-80 rounded-2xl border-4 border-black p-8 text-foreground ${slide.bgColor} transition-all duration-500`}>
        <div className="absolute inset-0 halftone text-black/10" />
        
        <div className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="mb-4">
              <Badge variant={getBadgeVariant(slide.color)}>{slide.badge}</Badge>
            </div>
            
            <h2 className="font-display text-4xl font-bold uppercase tracking-wider comic-shadow sm:text-5xl">
              {slide.title}
            </h2>
            <p className="mt-2 max-w-md text-sm uppercase tracking-wider text-foreground/90">
              {slide.tagline}
            </p>
            <p className="mt-4 max-w-lg text-sm text-foreground/80">
              {slide.description}
            </p>
          </div>
          
          <svg className="absolute -top-10 -right-10 h-40 w-40 opacity-20" viewBox="0 0 100 100">
            <path 
              d="M50 0 L61 35 L98 35 L68 57 L79 92 L50 70 L21 92 L32 57 L2 35 L39 35 Z" 
              fill="currentColor" 
              className="text-foreground"
            />
            <text x="50" y="55" fontSize="12" fontWeight="bold" textAnchor="middle" fill="currentColor" className="text-foreground">POW!</text>
          </svg>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <button 
            onClick={prevSlide}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-4 border-black bg-card font-bold uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1"
            aria-label="Slide anterior"
          >
            ‹
          </button>
          <button 
            onClick={nextSlide}
            className="flex h-10 w-10 items-center justify-center rounded-lg border-4 border-black bg-card font-bold uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1"
            aria-label="Slide siguiente"
          >
            ›
          </button>
        </div>
        
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 w-8 rounded-full border-2 border-black transition-all ${
                index === current ? 'bg-secondary w-12' : 'bg-muted'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}