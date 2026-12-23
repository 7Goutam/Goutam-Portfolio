import { useState } from 'react';
import {
  ArrowDownRight,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';

export function Hero() {
  const [previewMode, setPreviewMode] = useState('ui');

  return (
    <div className="hero-backdrop" id="top">
      <div className="wrap">
        <div className="hero">
          <div>
            <span className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </span>

            <h1>
              {PROFILE.headlinePrefix}{' '}
              <em>{PROFILE.headlineEmphasis}</em>{' '}
              {PROFILE.headlineSuffix}
            </h1>

            <p className="hero-lead">{PROFILE.lead}</p>

            <div className="btn-row">
              <a className="btn btn-primary" href="#work">
                See my work
                <ArrowDownRight size={17} />
              </a>
              <a className="btn" href={`mailto:${PROFILE.email}`}>
                <Mail size={16} />
                Say hello
              </a>
            </div>

            <div className="hero-meta-row">
              <span className="hero-meta-item">
                <MapPin size={15} />
                {PROFILE.locationShort}, India
              </span>
              <div className="hero-quick-links">
                <a
                  className="hero-social"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a
                  className="hero-social"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={15} />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Wireframe ↔ UI Workbench Preview */}
          <div
            className={`workbench ${previewMode === 'wireframe' ? 'wireframe' : ''}`}
            aria-label="Interactive design preview showing wireframe and high-fidelity UI modes"
          >
            <div className="workbench-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>

              <div className="mode-switch" role="group" aria-label="Preview fidelity mode">
                <button
                  type="button"
                  className={`mode-btn ${previewMode === 'wireframe' ? 'active' : ''}`}
                  onClick={() => setPreviewMode('wireframe')}
                  aria-pressed={previewMode === 'wireframe'}
                >
                  <Layers size={12} />
                  Wireframe
                </button>
                <button
                  type="button"
                  className={`mode-btn ${previewMode === 'ui' ? 'active' : ''}`}
                  onClick={() => setPreviewMode('ui')}
                  aria-pressed={previewMode === 'ui'}
                >
                  <Sparkles size={12} />
                  UI
                </button>
              </div>
            </div>

            <div className="workbench-body">
              <div className="wb-card">
                <div className="wb-top-row">
                  <span className="wb-badge">
                    {previewMode === 'wireframe' ? 'COMPONENT_01' : 'Featured component'}
                  </span>
                  <span className="wb-label">
                    {previewMode === 'wireframe' ? 'flex / gap-12' : 'Interactive'}
                  </span>
                </div>
                <div className="wb-title">
                  {previewMode === 'wireframe' ? '[Card Headline]' : 'Clarity meets craft'}
                </div>
                <div className="wb-bars" aria-hidden="true">
                  <div className="wb-bar" style={{ width: '92%' }} />
                  <div className="wb-bar" style={{ width: '74%' }} />
                </div>
                <div className="wb-actions">
                  <span className="wb-pill-primary">
                    {previewMode === 'wireframe' ? 'BTN_PRIMARY' : 'Primary CTA'}
                  </span>
                  <span className="wb-pill-secondary">
                    {previewMode === 'wireframe' ? 'BTN_OUTLINE' : 'Details'}
                  </span>
                </div>
              </div>

              <div className="wb-bottom-grid">
                <div className="wb-card">
                  <span className="wb-label">
                    {previewMode === 'wireframe' ? 'COLOR_TOKENS' : 'Palette'}
                  </span>
                  <div className="wb-swatches" aria-hidden="true">
                    <i className="wb-swatch" style={{ background: 'var(--accent)' }} />
                    <i className="wb-swatch" style={{ background: 'var(--accent2)' }} />
                    <i className="wb-swatch" style={{ background: 'var(--text)' }} />
                    <i className="wb-swatch" style={{ background: 'var(--soft)' }} />
                  </div>
                </div>
                <div className="wb-card">
                  <span className="wb-label">
                    {previewMode === 'wireframe' ? 'SPACING_GRID' : 'A11y Spec'}
                  </span>
                  <div className="wb-spec">
                    <span>{previewMode === 'wireframe' ? '8px base' : 'Tap target'}</span>
                    <strong>{previewMode === 'wireframe' ? '4 cols' : '≥ 44px'}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="workbench-footer">
              <span>Try toggling Wireframe ↔ UI</span>
              <span className="wb-hint-accent">
                {previewMode === 'wireframe' ? 'mode: lo-fi' : 'mode: hi-fi'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
