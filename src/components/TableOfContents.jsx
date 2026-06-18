import '../styles/TableOfContents.css'

const sections = [
  { id: 'cover', title: 'Cover' },
  { id: 'toc', title: 'Table of Contents' },
  { id: 'worldbuilding', title: 'World Building' },
  { id: 'megatrends', title: 'Megatrends Analysis' },
  { id: 'manifiesto', title: 'Manifesto' },
  { id: 'casestudies', title: 'Case Studies & Experimentation' },
  { id: 'conclusions', title: 'Research Conclusions' },
  { id: 'location', title: 'Analysis of Intervened Location' },
  { id: 'objective', title: 'Project Objective & Scope' },
  { id: 'experimentation', title: 'Experimentation with Digital Tools' },
  { id: 'proposal', title: 'Speculative Project Proposal' },
  { id: 'prototype', title: 'Final Prototype' },
]

export default function TableOfContents() {
  return (
    <section id="toc" className="toc-section">
      <div className="toc-content">
        <h1 className="toc-title">Table of Contents</h1>
        <ol className="toc-list">
          {sections.map((section, i) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="toc-link">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
