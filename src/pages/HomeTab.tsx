import type { TranslationSet } from '../types/portfolio'

type HomeTabProps = {
  onOpenProjects: () => void
  onOpenContact: () => void
  t: TranslationSet
}

export function HomeTab({ onOpenProjects, onOpenContact, t }: HomeTabProps) {
  return (
    <section className="tab-panel hero" aria-labelledby="home-title">
      <p className="eyebrow">{t.home.eyebrow}</p>
      <h1 id="home-title">
        {t.home.titleLead} <span>{t.home.titleAccent}</span>{t.home.titleTail}
      </h1>
      <p className="hero-copy">{t.home.copy}</p>
      <div className="hero-actions">
        <button type="button" className="btn-primary" onClick={onOpenProjects}>
          {t.home.projectsCta}
        </button>
        <button type="button" className="btn-secondary" onClick={onOpenContact}>
          {t.home.contactCta}
        </button>
      </div>
    </section>
  )
}
