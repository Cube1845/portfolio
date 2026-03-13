import { useMemo, useState } from 'react'
import type { ProjectItem, TranslationSet } from '../types/portfolio'

import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

type ProjectsTabProps = {
  projects: ProjectItem[]
  loading: boolean
  error: string | null
  t: TranslationSet
}

export function ProjectsTab({ projects, loading, error, t }: ProjectsTabProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? null,
    [projects, selectedProjectId],
  )

  if (loading) {
    return (
      <section className="tab-panel" aria-labelledby="projects-title">
        <h2 id="projects-title">{t.projects.title}</h2>
        <p className="section-copy">{t.projects.loading}</p>
      </section>
    )
  }

  if (selectedProject) {
    return (
      <section className="tab-panel" aria-labelledby="project-detail-title">
        <button type="button" className="back-btn" onClick={() => setSelectedProjectId(null)}>
          {t.projects.backToList}
        </button>

        <article className="project-detail">
          <h2 id="project-detail-title">{selectedProject.title}</h2>
          <p className="detail-topic">
            <strong>{t.projects.topicLabel}:</strong> {selectedProject.topic}
          </p>
          <p className="section-copy">{selectedProject.description}</p>

          <div className="detail-stack">
            <strong>{t.projects.stackLabel}:</strong>
            <div className="stack-list">
              {selectedProject.stack.map((tech) => (
                <span key={`${selectedProject.id}-${tech}`}>{tech}</span>
              ))}
            </div>
          </div>

          {selectedProject.link && (
            <a href={selectedProject.link} target="_blank" rel="noreferrer" className="project-link">
              {t.projects.viewProject} ↗
            </a>
          )}

          {selectedProject && (
            <Lightbox
              open={lightboxIndex !== null}
              close={() => setLightboxIndex(null)}
              index={lightboxIndex ?? 0}
              slides={selectedProject.gallery.map((src) => ({ src }))}
            />
          )}

          <h3 className="detail-readme-title">{t.projects.galleryLabel}</h3>
          {selectedProject.gallery.length > 0 ? (
            <div className="project-gallery-grid">
              {selectedProject.gallery.map((imagePath, index) => (
                <figure key={`${selectedProject.id}-gallery-${imagePath}-${index}`} className="project-gallery-item">
                  <img
                    src={imagePath}
                    alt={`${selectedProject.title} screenshot ${index + 1}`}
                    loading="lazy"
                    style={{ cursor: "pointer" }}
                    onClick={() => setLightboxIndex(index)}
                  />
                </figure>
              ))}
            </div>
          ) : (
            <p className="section-copy">{t.projects.galleryEmpty}</p>
          )}
        </article>
      </section>
    )
  }

  return (
    <section className="tab-panel" aria-labelledby="projects-title">
      <h2 id="projects-title">{t.projects.title}</h2>
      <p className="section-copy">{t.projects.copy}</p>
      {error && <p className="section-copy">{error}</p>}
      {projects.length === 0 && !error && <p className="section-copy">{t.projects.empty}</p>}

      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-topic">{project.topic}</p>
            <p>{project.summary}</p>
            <div className="stack-list project-stack-list">
              {project.stack.map((tech) => (
                <span key={`${project.id}-list-${tech}`}>{tech}</span>
              ))}
            </div>
            <button type="button" className="project-open-btn" onClick={() => setSelectedProjectId(project.id)}>
              {t.projects.viewProject}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
