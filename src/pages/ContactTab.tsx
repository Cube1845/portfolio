import type { TranslationSet } from '../types/portfolio'

type ContactTabProps = {
  year: number
  t: TranslationSet
}

export function ContactTab({ year, t }: ContactTabProps) {
  return (
    <section className="tab-panel" aria-labelledby="contact-title">
      <h2 id="contact-title">{t.contact.title}</h2>
      <p>
        <strong>{t.contact.nameLabel}:</strong> Jakub Wieszała
      </p>
      <p>
        <strong>{t.contact.emailLabel}:</strong>{' '}
        <a href="mailto:wieszalajakub@gmail.com">wieszalajakub@gmail.com</a>
      </p>
      <p>
        <strong>{t.contact.githubLabel}:</strong>{' '}
        <a href="https://github.com/Cube1845" target="_blank" rel="noreferrer">
          https://github.com/Cube1845
        </a>
      </p>
      <small>© {year} Jakub Wieszała</small>
    </section>
  )
}
