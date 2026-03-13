import { useMemo, useState } from 'react'
import { Navbar } from './components/Navbar'
import { getManualProjects } from './data/manualProjects'
import { getTranslations } from './data/translations'
import { AboutTab } from './pages/AboutTab'
import { ContactTab } from './pages/ContactTab'
import { HomeTab } from './pages/HomeTab'
import { ProjectsTab } from './pages/ProjectsTab'
import type { Language, TabKey } from './types/portfolio'

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home')
  const [language, setLanguage] = useState<Language>('pl')
  const year = useMemo(() => new Date().getFullYear(), [])
  const t = useMemo(() => getTranslations(language), [language])
  const projects = useMemo(() => getManualProjects(language), [language])

  return (
    <div className="site-shell">
      <div className="bg-orb orb-top" />
      <div className="bg-orb orb-bottom" />

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        onSelectLanguage={setLanguage}
        t={t}
      />

      <main className="tab-container">
        {activeTab === 'home' && (
          <HomeTab t={t} onOpenProjects={() => setActiveTab('projects')} onOpenContact={() => setActiveTab('contact')} />
        )}
        {activeTab === 'about' && <AboutTab t={t} />}
        {activeTab === 'projects' && <ProjectsTab projects={projects} loading={false} error={null} t={t} />}
        {activeTab === 'contact' && <ContactTab year={year} t={t} />}
      </main>
    </div>
  )
}
