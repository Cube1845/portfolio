import ReactCountryFlag from 'react-country-flag'
import type { Language, TabKey, TranslationSet } from '../types/portfolio'

type NavbarProps = {
  activeTab: TabKey
  onSelectTab: (tab: TabKey) => void
  language: Language
  onSelectLanguage: (language: Language) => void
  t: TranslationSet
}

const tabs: TabKey[] = ['home', 'about', 'projects', 'contact']

export function Navbar({ activeTab, onSelectTab, language, onSelectLanguage, t }: NavbarProps) {
  return (
    <header className="site-header">
      <p className="brand">Jakub Wieszała</p>

      <div className="header-controls">
        <div className="language-switch" role="group" aria-label={t.languageLabel}>
          <button
            type="button"
            className={language === 'pl' ? 'flag-btn active' : 'flag-btn'}
            onClick={() => onSelectLanguage('pl')}
          >
            <ReactCountryFlag countryCode="PL" svg style={{ fontSize: "1.2em", margin: '0px 5px' }} /> PL
          </button>
          <button
            type="button"
            className={language === 'en' ? 'flag-btn active' : 'flag-btn'}
            onClick={() => onSelectLanguage('en')}
          >
            <ReactCountryFlag countryCode="GB" svg style={{ fontSize: "1.2em", margin: '0px 5px' }} /> EN
          </button>
        </div>

        <nav className="top-nav" aria-label="Main navigation">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onSelectTab(tab)}
              className={activeTab === tab ? 'tab-btn active' : 'tab-btn'}
            >
              {t.nav[tab]}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
