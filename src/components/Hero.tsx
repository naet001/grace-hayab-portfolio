import { Megaphone } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="editorial-hero scroll-mt-24 px-6">
      <div className="editorial-hero-grid mx-auto">
        <div className="editorial-hero-copy">
          <h1>
            Zenom <span>Hayab</span>
          </h1>
          <p className="editorial-role">
            <Megaphone className="editorial-role-icon" aria-hidden="true" />
            Brand Strategist
          </p>
          <p>
            A short introduction goes here. This is a placeholder hero section
            for a clear, minimal personal portfolio.
          </p>
        </div>
        <figure className="editorial-hero-art">
          <img
            className="editorial-hero-image"
            src="/images/hero-image.jpg"
            alt="Zenom Hayab"
            width={3499}
            height={5057}
          />
          <figcaption className="editorial-hero-caption">
            Portfolio · Zenom Hayab
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
