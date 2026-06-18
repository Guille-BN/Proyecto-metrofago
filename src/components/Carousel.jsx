import { useState } from 'react'
import '../styles/Carousel.css'

export default function Carousel({ slides, title }) {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((current + 1) % slides.length)
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length)

  return (
    <div className="carousel-container">
      <h2 className="carousel-title">{title}</h2>
      <div className="carousel-viewport">
        <button className="carousel-arrow prev" onClick={prev} aria-label="Previous slide">
          ←
        </button>

        <div className="carousel-slide">
          <img src={slides[current]} alt={`Slide ${current + 1}`} />
        </div>

        <button className="carousel-arrow next" onClick={next} aria-label="Next slide">
          →
        </button>
      </div>

      <div className="carousel-counter">
        {current + 1} / {slides.length}
      </div>

      <div className="carousel-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
