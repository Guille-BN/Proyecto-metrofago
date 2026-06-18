import { useMemo } from 'react'
import '../styles/CaseStudy.css'

export default function ExperimentationScroll() {
  const assets = useMemo(() => {
    const modules = import.meta.glob('../assets/Experimentation-Digital-tools/*', { as: 'url', eager: true })
    const entries = Object.entries(modules)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([, url]) => url)
    return entries
  }, [])

  if (!assets.length) {
    return (
      <section id="experimentation" className="carousel-section">
        <div style={{ padding: '4rem', textAlign: 'center' }}>No experimentation assets found in src/assets/Experimentation-Digital-tools.</div>
      </section>
    )
  }

  return (
    <section id="experimentation" className="case-study-section">
      <div className="case-study-title">Experimentation with Digital Tools</div>
      <div className="case-study-scroll">
        {assets.map((url, idx) => {
          const lower = url.toLowerCase()
          if (lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.mov')) {
            return (
              <video key={idx} className="case-study-media" controls playsInline>
                <source src={url} />
                Your browser does not support the video tag.
              </video>
            )
          }

          return <img key={idx} src={url} alt={`exp-${idx + 1}`} className="case-study-media" />
        })}
      </div>
    </section>
  )
}
