import { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio.js';

export function CaseStudyModal({ projectId, onClose, onSelectProject }) {
  const closeRef = useRef(null);
  const currentIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : null;

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
      >
        <div
          className="modal-hero"
          style={{
            background: `linear-gradient(145deg, ${project.accentFrom}, ${project.accentTo})`,
          }}
        >
          <div>
            <div className="modal-hero-meta">
              Case study {project.index} · {project.typeLabel}
            </div>
            <h3 id="case-modal-title">{project.title}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study dialog"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-scroll">
          <p className="modal-summary">{project.summary}</p>

          <div className="modal-grid">
            <div className="modal-info-box">
              <span className="modal-info-label">Role</span>
              <span className="modal-info-val">{project.role}</span>
            </div>
            <div className="modal-info-box">
              <span className="modal-info-label">Context</span>
              <span className="modal-info-val">{project.context}</span>
            </div>
            <div className="modal-info-box">
              <span className="modal-info-label">Timeline</span>
              <span className="modal-info-val">{project.year}</span>
            </div>
          </div>

          <div className="modal-section">
            <h4>The goal</h4>
            <p>{project.goal}</p>
          </div>

          <div className="modal-section">
            <h4>What I built &amp; designed</h4>
            <p>{project.whatIDid}</p>
          </div>

          <div className="modal-section">
            <h4>Key highlights</h4>
            <ul className="check-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} className="check-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4>Primary focus</h4>
            <p>{project.focus}</p>
          </div>

          <div className="tag-row">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <div className="btn-row">
            {project.liveUrl && (
              <a
                className="btn btn-primary"
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit live site
                <ArrowUpRight size={17} />
              </a>
            )}
            {project.githubUrl && (
              <a
                className="btn"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} />
                View source on GitHub
              </a>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onSelectProject(prevProject.id)}
          >
            <ArrowLeft size={15} />
            {prevProject.title}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onSelectProject(nextProject.id)}
          >
            {nextProject.title}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
