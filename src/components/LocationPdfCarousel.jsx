import { useEffect, useState } from 'react'
import Carousel from './Carousel'
import '../styles/Carousel.css'

// pdfjs imports
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf'
// Vite requires importing worker files with ?url so they are served as assets
// use the .mjs worker file that ships with pdfjs-dist
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

// Resolve the PDF URL relative to this module. Using `new URL(..., import.meta.url)`
// avoids issues with spaces or bundler import semantics.
const pdfUrl = new URL('../assets/Analysis-Location/Documentos escaneados.pdf', import.meta.url).href

export default function LocationPdfCarousel({ title = 'Analysis of Intervened Location' }) {
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadPdf() {
      try {
        // fetch the PDF as an ArrayBuffer and provide it to pdfjs explicitly
        const resp = await fetch(pdfUrl)
        if (!resp.ok) throw new Error('Failed to fetch PDF: ' + resp.status)
        const arrayBuffer = await resp.arrayBuffer()

        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer })
        const pdf = await loadingTask.promise
        const numPages = pdf.numPages
        const imgs = []

        for (let i = 1; i <= numPages; i++) {
          const page = await pdf.getPage(i)
          const scale = 1.5
          const viewport = page.getViewport({ scale })

          const canvas = document.createElement('canvas')
          const context = canvas.getContext('2d')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)

          const renderContext = {
            canvasContext: context,
            viewport,
          }

          await page.render(renderContext).promise
          const dataUrl = canvas.toDataURL('image/png')
          imgs.push(dataUrl)

          // slight yield so UI can breathe for large PDFs
          await new Promise((r) => setTimeout(r, 20))
          if (cancelled) break
        }

        if (!cancelled) setSlides(imgs)
      } catch (err) {
        // fallback: leave placeholder slide
        // eslint-disable-next-line no-console
        console.error('Failed to load PDF for LocationAnalysis:', err)
        setSlides(['/assets/location/placeholder.svg'])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadPdf()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <section id="location" className="carousel-section">
        <div style={{ padding: '4rem', textAlign: 'center' }}>Loading location PDF slides…</div>
      </section>
    )
  }

  return (
    <section id="location" className="carousel-section">
      <Carousel slides={slides.length ? slides : ['/assets/location/placeholder.svg']} title={title} />
    </section>
  )
}
