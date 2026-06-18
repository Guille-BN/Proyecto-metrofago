import '../styles/TextSection.css'

export default function TextSection({ title, subtitle, children, accentColor = '#185fa5' }) {
  return (
    <section className="text-section">
      <div className="text-section-content">
        <h1 className="text-section-title" style={{ color: accentColor }}>
          {title}
        </h1>
        {subtitle && <h2 className="text-section-subtitle">{subtitle}</h2>}
        <div className="text-section-body" style={{ borderColor: accentColor }}>
          {children}
        </div>
      </div>
    </section>
  )
}
