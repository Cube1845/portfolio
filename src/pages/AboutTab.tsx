import type { TranslationSet } from '../types/portfolio'

type AboutTabProps = {
  t: TranslationSet
}

export function AboutTab({ t }: AboutTabProps) {
  return (
    <section className="tab-panel" aria-labelledby="about-title">
      <h2 id="about-title">{t.about.title}</h2>
      <p className="section-copy">{t.about.copy}</p>

      <div className="about-grid">
        {t.about.cards.map((card) => (
          <article key={card.title} className="about-card">
            <div className="about-card-head">
              <span className="about-icon" aria-hidden="true">
                {card.icon}
              </span>
              <h3>{card.title}</h3>
            </div>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
