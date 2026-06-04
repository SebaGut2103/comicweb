import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { categories, comics, slides } from './data/comics'
import './App.css'

const navLinks = [
  { href: '#destacados', label: 'Destacados' },
  { href: '#productos', label: 'Productos' },
  { href: '#categorias', label: 'Categorías' },
  { href: '#newsletter', label: 'Newsletter' },
]

const featureItems = [
  { title: 'Envío express', subtitle: '24h a todo el país' },
  { title: 'Garantía pop', subtitle: 'Devolución en 15 días' },
  { title: 'Pago seguro', subtitle: 'Checkout cifrado' },
]

const categoryAccent = {
  'comic-red': 'from-[#ef4444] to-[#dc2626] text-white',
  'comic-yellow': 'from-[#facc15] to-[#f59e0b] text-black',
  'comic-blue': 'from-[#3b82f6] to-[#2563eb] text-white',
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' })
  const selectedSlide = slides[activeSlide]

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setActiveSlide(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)
    return () => emblaApi.off('select', onSelect)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const timer = window.setInterval(() => emblaApi.scrollNext(), 5000)
    return () => window.clearInterval(timer)
  }, [emblaApi])

  const handlePrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const handleNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const handleNav = useCallback((href: string) => {
    setMobileOpen(false)
    window.location.hash = href
  }, [])

  return (
    <div className="font-[family-name:var(--font-sans)] bg-background text-foreground">
      <header className="border-b-4 border-primary bg-[#090909]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="rounded-[1.5rem] border-4 border-black bg-primary px-4 py-3 text-xl font-[family-name:var(--font-display)] uppercase tracking-[0.35em] text-foreground shadow-comic">POP</div>
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-secondary">Tienda</p>
              <p className="text-lg font-bold uppercase tracking-[0.4em]">ComicBook</p>
            </div>
          </a>

          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem] border-4 border-black bg-card text-foreground md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
          >
            ☰
          </button>

          <nav className={`${mobileOpen ? 'max-h-96' : 'max-h-0'} w-full overflow-hidden transition-all duration-300 md:order-none md:max-h-full md:w-auto`}>
            <ul className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-full border-4 border-black bg-card px-5 py-3 text-sm uppercase tracking-[0.3em] text-foreground transition hover:border-secondary hover:text-secondary md:px-3"
                    onClick={() => handleNav(link.href)}
                  >
                    <span>{link.label}</span>
                    <span className="block h-0.5 w-6 scale-x-0 bg-secondary transition-all duration-300 group-hover:scale-x-100" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-[1rem] border-4 border-black bg-card px-4 py-3 text-lg">🔍</button>
            <button className="rounded-[1rem] border-4 border-black bg-card px-4 py-3 text-lg">👤</button>
            <button className="relative rounded-[1rem] border-4 border-black bg-card px-4 py-3 text-lg">
              🛒
              <span className="absolute -right-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-xs font-bold text-black">3</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16">
        <section className="relative mt-10 overflow-hidden rounded-[2rem] border-4 border-black bg-[#111] shadow-comic">
          <div className="absolute inset-0 halftone text-white/10" />
          <div className="absolute right-5 top-5 rotate-[-10deg] text-center">
            <div className="badge-comic bg-secondary text-background">{selectedSlide.badge}</div>
            <div className="mt-4 inline-flex items-center justify-center rounded-full border-4 border-black bg-foreground px-5 py-4 text-sm font-bold uppercase tracking-[0.4em] text-black shadow-comic">POW!</div>
          </div>

          <div className="embla overflow-hidden py-12" ref={emblaRef}>
            <div className="flex touch-pan-y gap-6">
              {slides.map((slide) => (
                <article
                  key={slide.id}
                  className={`relative min-w-full overflow-hidden rounded-[2rem] p-8 text-foreground shadow-[inset_0_0_0_4px_rgba(0,0,0,1)] ${slide.bgColor}`}
                >
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative flex min-h-[360px] flex-col justify-between gap-8 lg:min-h-[420px]">
                    <div className="space-y-4">
                      <p className="text-sm uppercase tracking-[0.35em] text-[#ffffffcc]">{slide.tagline}</p>
                      <h2 className="text-4xl font-[family-name:var(--font-display)] uppercase tracking-[0.3em] text-foreground comic-shadow sm:text-5xl">{slide.title}</h2>
                      <p className="max-w-2xl text-sm leading-7 text-[#ffffffdd]">{slide.description}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <button className="button-comic">Comprar ahora</button>
                      <button className="inline-flex items-center justify-center rounded-[1rem] border-4 border-black bg-card px-6 py-3 text-sm uppercase tracking-[0.35em] text-foreground transition hover:-translate-x-1 hover:-translate-y-1 hover:border-secondary">
                        Ver colección
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" className="button-comic w-full md:w-auto" onClick={handlePrev}>Anterior</button>
            <div className="flex items-center justify-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`h-3 w-3 rounded-full transition ${activeSlide === index ? 'bg-secondary' : 'bg-white/30'}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Ver ${slide.title}`}
                />
              ))}
            </div>
            <button type="button" className="button-comic w-full md:w-auto" onClick={handleNext}>Siguiente</button>
          </div>
        </section>

        <section className="mt-12 rounded-[2rem] border-4 border-black bg-muted px-6 py-8 diagonal-stripes text-muted-foreground">
          <div className="grid gap-4 md:grid-cols-3">
            {featureItems.map((feature) => (
              <div key={feature.title} className="rounded-[1.5rem] border-4 border-black bg-[#131313] p-6 text-center">
                <p className="text-sm uppercase tracking-[0.35em] text-secondary">{feature.title}</p>
                <p className="mt-3 text-lg font-semibold text-foreground">{feature.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="productos" className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-secondary">Oferta</p>
              <h2 className="mt-3 text-3xl font-[family-name:var(--font-display)] uppercase tracking-[0.25em] text-foreground comic-shadow">Grid de productos</h2>
            </div>
            <p className="max-w-xl text-sm text-slate-400">Explora una selección de títulos con estilo pop art, precios destacados y etiquetas exclusivas.</p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {comics.map((comic) => (
              <article key={comic.id} className="product-card">
                <div className="relative overflow-hidden rounded-[1.75rem]">
                  <img src={comic.image} alt={comic.title} className="h-[420px] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/30" />
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="product-badge">
                      {comic.isNew ? 'NUEVO' : comic.isBestseller ? 'BESTSELLER' : comic.discount ? `${comic.discount}% OFF` : 'POPULAR'}
                    </span>
                    <button type="button" className="rounded-full border-4 border-black bg-white/90 p-2 text-lg text-[#ef4444] shadow-comic transition hover:-translate-x-0.5 hover:-translate-y-0.5">
                      ♥
                    </button>
                  </div>
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs uppercase tracking-[0.35em] text-secondary">{comic.category}</p>
                    <p className="text-sm text-muted-foreground">{comic.rating} ★</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-[family-name:var(--font-display)] uppercase tracking-[0.25em] text-foreground">{comic.title}</h3>
                    <p className="mt-2 text-sm text-slate-400">{comic.author}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {comic.originalPrice ? <span className="text-sm line-through text-muted-foreground">${comic.originalPrice.toFixed(2)}</span> : null}
                    <span className="text-2xl font-[family-name:var(--font-display)] text-primary">${comic.price.toFixed(2)}</span>
                  </div>
                  <button className="button-comic w-full">Añadir al carrito</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="categorias" className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-secondary">Categorías</p>
              <h2 className="mt-3 text-3xl font-[family-name:var(--font-display)] uppercase tracking-[0.25em] text-foreground comic-shadow">Escoge tu universo</h2>
            </div>
            <p className="max-w-xl text-sm text-slate-400">Cada categoría trae una paleta y atmósfera distinta para tu colección.</p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.id}
                className={`group overflow-hidden rounded-[1.75rem] border-4 border-black p-6 shadow-comic transition duration-300 hover:-translate-x-1 hover:-translate-y-1 ${categoryAccent[category.color]}`}
              >
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-black text-2xl">{category.icon}</div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-[#ffffffcc]">{category.name}</p>
                    <p className="mt-2 text-2xl font-[family-name:var(--font-display)] uppercase tracking-[0.2em] text-foreground">{category.count} títulos</p>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-6 text-[#f8f8f8cc]">{category.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="newsletter" className="mt-14 rounded-[2rem] border-4 border-black bg-secondary px-6 py-10 text-black">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em]">¡Suscríbete!</p>
              <h2 className="mt-3 text-3xl font-[family-name:var(--font-display)] uppercase tracking-[0.25em]">Recibe ofertas únicas</h2>
              <p className="mt-4 max-w-xl text-sm">Únete a la lista de correo para no perder drops limitados, packs exclusivos y promociones de comic book.</p>
            </div>
            <form className="flex flex-col gap-4 sm:flex-row">
              <label className="sr-only" htmlFor="email-newsletter">Correo electrónico</label>
              <input
                id="email-newsletter"
                type="email"
                placeholder="tu@correo.com"
                className="w-full rounded-[1rem] border-4 border-black bg-[#111] px-5 py-4 text-sm text-white outline-none placeholder:text-slate-400"
              />
              <button type="submit" className="button-comic w-full sm:w-auto">Suscribirme</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#090909] px-6 py-10 text-muted-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-2xl font-[family-name:var(--font-display)] uppercase tracking-[0.35em] text-primary comic-shadow">ComicWeb</p>
            <p className="max-w-sm text-sm text-slate-400">Tu destino pop art para cómics, envíos rápidos y colecciones exclusivas con sabor comic book.</p>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.35em] text-foreground">Tienda</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><a href="#destacados" className="hover:text-foreground">Destacados</a></li>
              <li><a href="#productos" className="hover:text-foreground">Productos</a></li>
              <li><a href="#categorias" className="hover:text-foreground">Categorías</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.35em] text-foreground">Ayuda</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-foreground">Envíos</a></li>
              <li><a href="#" className="hover:text-foreground">Garantía</a></li>
              <li><a href="#" className="hover:text-foreground">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.35em] text-foreground">Síguenos</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {['IG', 'TT', 'FB'].map((social) => (
                <a key={social} href="#" className="flex h-11 w-11 items-center justify-center rounded-[1rem] border-4 border-black bg-card text-sm font-bold uppercase text-foreground transition hover:-translate-y-0.5">{social}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">Métodos de pago seguros con Visa, MasterCard y PayPal.</div>
      </footer>
    </div>
  )
}

export default App
