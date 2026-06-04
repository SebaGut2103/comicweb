import type { Comic } from '../data/comics'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

interface ProductCardProps {
  comic: Comic
}

export function ProductCard({ comic }: ProductCardProps) {
  return (
    <article className="group relative">
      <div className="border-4 border-black bg-card shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1">
        <div className="relative aspect-[2/3] w-full overflow-hidden">
          <img 
            src={comic.image} 
            alt={comic.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          
          {comic.isNew && (
            <div className="absolute top-2 right-2">
              <Badge variant="secondary">NUEVO</Badge>
            </div>
          )}
          
          {comic.isBestseller && !comic.isNew && (
            <div className="absolute top-2 right-2">
              <Badge variant="accent">BESTSELLER</Badge>
            </div>
          )}
          
          {comic.discount && !comic.isNew && !comic.isBestseller && (
            <div className="absolute top-2 right-2">
              <Badge variant="primary">{comic.discount}% OFF</Badge>
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="mb-2">
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{comic.category}</p>
            <h3 className="mt-1 font-display text-lg font-bold uppercase text-foreground comic-shadow">{comic.title}</h3>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-primary comic-shadow">${comic.price.toFixed(2)}</span>
              {comic.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">${comic.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">{comic.rating} ★</span>
          </div>
        </div>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        <Button variant="secondary">Añadir al carrito</Button>
      </div>
    </article>
  )
}