import { useMemo } from 'react'
import '../styles/CaseStudy.css'

export default function CaseStudyScroll() {
  // Use Vite's import.meta.glob to collect all assets in the folder at build time
  const assets = useMemo(() => {
    const modules = import.meta.glob('../assets/Case-Study/*', { as: 'url', eager: true })
    // modules is an object { './path/file.ext': 'http://.../file.ext' }
    const entries = Object.entries(modules)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([, url]) => url)
    return entries
  }, [])

  if (!assets.length) {
    return (
      <section id="casestudies" className="carousel-section">
        <div style={{ padding: '4rem', textAlign: 'center' }}>No case study assets found in src/assets/Case-Study.</div>
      </section>
    )
  }

  return (
    <section id="casestudies" className="case-study-section">
      <div className="case-study-title">Case Studies, Experimentation & Design Process</div>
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

          return <img key={idx} src={url} alt={`case-${idx + 1}`} className="case-study-media" />
        })}
      </div>
    </section>
  )
}
