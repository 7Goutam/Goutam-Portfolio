import { useState, useMemo } from 'react';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

function ProjectMiniMockup({ projectId }) {
  if (projectId === 'ambeebuilders') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui-bar">
          <i />
          <i />
          <i />
          <span />
        </div>
        <div className="mini-line" style={{ width: '78%' }} />
        <div className="mini-line dim" style={{ width: '54%', marginTop: 6 }} />
        <div className="mini-grid-2">
          <div className="mini-block tall" />
          <div className="mini-block tall" />
        </div>
        <span className="mini-chip">Enquire now →</span>
      </div>
    );
  }

  if (projectId === 'skincare') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui-bar">
          <i />
          <i />
          <i />
          <span />
        </div>
        <div className="mini-line" style={{ width: '62%' }} />
        <div className="mini-grid-3">
          <div className="mini-block tall" />
          <div className="mini-block tall" />
          <div className="mini-block tall" />
        </div>
        <div className="mini-line dim" style={{ width: '48%', marginTop: 8 }} />
      </div>
    );
  }

  if (projectId === 'soch') {
    return (
      <div className="mini-ui" aria-hidden="true">
        <div className="mini-ui-bar">
          <i />
          <i />
          <i />
          <span />
        </div>
        <div className="mini-grid-2" style={{ marginTop: 0 }}>
          <div className="mini-block" />
          <div className="mini-block" />
        </div>
        <div className="mini-grid-3">
          <div className="mini-block" style={{ height: 32 }} />
          <div className="mini-block" style={{ height: 32 }} />
          <div className="mini-block" style={{ height: 32 }} />
        </div>
        <span className="mini-chip">Register event</span>
      </div>
    );
  }

  return (
    <div className="mini-ui" aria-hidden="true">
      <div className="mini-pipeline">
        <div className="mini-stage">
          <span>01 · OpenCV + OCR</span>
          <span className="mini-stage-dot" />
        </div>
        <div className="mini-stage">
          <span>02 · Record Match</span>
          <span className="mini-stage-dot" />
        </div>
        <div className="mini-stage">
          <span>03 · ML Anomaly Check</span>
          <span className="mini-stage-dot" />
        </div>
      </div>
    </div>
  );
}

export function CaseStudies({ onOpenCase }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const counts = useMemo(() => {
    const map = { all: PROJECTS.length };
    PROJECTS.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="section-header">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="section-title">Projects, framed as case studies</h2>
          </div>
          <p className="section-subtitle">
            Filter by focus area or open any project for the full problem statement,
            decisions, and links.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
              <span className="filter-count">{counts[cat.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className="cases-list">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article className="case-card">
                <div
                  className="case-visual"
                  style={{
                    background: `linear-gradient(150deg, ${project.accentFrom}, ${project.accentTo})`,
                  }}
                >
                  <div className="case-visual-top">
                    <span className="case-index">{project.index}</span>
                    <span className="case-type-badge">{project.typeLabel}</span>
                  </div>
                  <ProjectMiniMockup projectId={project.id} />
                </div>

                <div className="case-body">
                  <div>
                    <div className="case-meta">{project.meta}</div>
                    <h3 className="case-title">{project.title}</h3>

                    <dl className="case-dl">
                      <div className="case-dl-row">
                        <dt>Goal</dt>
                        <dd>{project.goal}</dd>
                      </div>
                      <div className="case-dl-row">
                        <dt>What I did</dt>
                        <dd>{project.whatIDid}</dd>
                      </div>
                      <div className="case-dl-row">
                        <dt>Focus</dt>
                        <dd>{project.focus}</dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <div className="tag-row" style={{ marginBottom: 16 }}>
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="case-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onOpenCase(project.id)}
                      >
                        <BookOpen size={15} />
                        Read case study
                      </button>

                      {project.liveUrl && (
                        <a
                          className="btn btn-sm"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Visit live site
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          className="btn btn-ghost btn-sm"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github size={15} />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
