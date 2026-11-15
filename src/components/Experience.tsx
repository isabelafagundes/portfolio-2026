import { useState } from 'react'
import { useLang } from '../i18n/LangContext'
import { SectionHeader } from './SectionHeader'

// Passar o mouse só abre a frente em quem tem mouse de verdade; no toque, vale o clique
const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function Experience() {
  const { t } = useLang()
  const e = t.experience
  const [cur, setCur] = useState(0)

  return (
    <section className="section" id="experience">
      <SectionHeader index="02" label={e.label} title={e.title} />
      <div className="experience">
        <aside className="experience__company reveal">
          <h3 className="experience__name">{e.company}</h3>
          <p className="muted">{e.place}</p>
          <ol className="timeline">
            {e.roles.map((r, i) => (
              <li key={r.period} className={i === 0 ? 'is-current' : ''}>
                <span className="timeline__dot" aria-hidden="true" />
                <span className="timeline__title">{r.title}</span>
                <span className="timeline__period">{r.period}</span>
              </li>
            ))}
          </ol>
          <div className="education">
            <p className="eyebrow">{e.education.label}</p>
            <p className="education__course">{e.education.course}</p>
            <p className="muted">{e.education.school}</p>
          </div>
        </aside>

        {/* Sumário das frentes: uma aberta por vez, com a frase embaixo do título */}
        <ol className="work reveal">
          {e.highlights.map((h, i) => (
            <li key={h.title} className={`work__item${i === cur ? ' is-active' : ''}`}>
              <button
                type="button"
                className="work__btn"
                aria-expanded={i === cur}
                aria-controls={`work-text-${i}`}
                onMouseEnter={() => canHover() && setCur(i)}
                onFocus={() => setCur(i)}
                onClick={() => setCur(i)}
              >
                <span className="work__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="work__title">{h.title}</span>
                <span className="work__plus" aria-hidden="true" />
              </button>
              <div className="work__drop" id={`work-text-${i}`}>
                <p className="work__text">{h.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
