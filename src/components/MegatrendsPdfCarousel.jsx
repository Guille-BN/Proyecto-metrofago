import { useEffect, useState } from 'react'
import Carousel from './Carousel'
import '../styles/Carousel.css'

// pdfjs imports
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

// Resolve the PDF URL relative to this module
const pdfUrl = new URL('../assets/Megatrends-Analysis/TRENDS.pdf', import.meta.url).href

export default function MegatrendsPdfCarousel({ title = 'Megatrends Analysis' }) {
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadPdf() {
      try {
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

          // slight yield for large PDFs
          await new Promise((r) => setTimeout(r, 20))
          if (cancelled) break
        }

        if (!cancelled) setSlides(imgs)
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('Failed to load Megatrends PDF:', err)
        setSlides(['/assets/megatrends/placeholder.svg'])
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
      <section id="megatrends" className="carousel-section">
        <div style={{ padding: '4rem', textAlign: 'center' }}>Loading megatrends PDF slides…</div>
      </section>
    )
  }

  return (
    <section id="megatrends" className="carousel-section">
      <Carousel slides={slides.length ? slides : ['/assets/megatrends/placeholder.svg']} title={title} />
    </section>
  )
}
