import { useState } from 'react';
import { Check, CheckCircle2, Copy, Palette } from 'lucide-react';
import {
  ACCENT_PRESETS,
  DESIGN_TOKENS_PREVIEW,
  USABILITY_PRINCIPLES,
} from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

export function DesignSystemSection({ theme, accent, setAccent, onCopy }) {
  const [sampleSize, setSampleSize] = useState(30);
  const [copiedToken, setCopiedToken] = useState('');
  const [demoDisabled, setDemoDisabled] = useState(false);

  function handleSwatchClick(token) {
    const hex = theme === 'dark' ? token.darkHex : token.lightHex;
    onCopy(hex, `${token.name} (${hex}) copied`);
    setCopiedToken(token.token);
    setTimeout(() => setCopiedToken(''), 1500);
  }

  return (
    <section className="section" id="system">
      <div className="wrap">
        <div className="section-header">
          <div>
            <p className="section-kicker">Design system</p>
            <h2 className="section-title">The principles behind this page</h2>
          </div>
          <p className="section-subtitle">
            This portfolio is itself a live token system — try switching the accent palette,
            copying swatches, or resizing the display specimen.
          </p>
        </div>

        <Reveal>
          <div className="ds-toolbar">
            <span className="ds-toolbar-label">
              <Palette size={16} />
              Live theme accent
            </span>
            <div className="accent-switcher" role="group" aria-label="Choose live accent color">
              {ACCENT_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`accent-chip ${accent === preset.id ? 'active' : ''}`}
                  onClick={() => setAccent(preset.id)}
                  aria-pressed={accent === preset.id}
                >
                  <span
                    className="accent-dot"
                    style={{ background: preset.swatch }}
                    aria-hidden="true"
                  />
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="ds-grid">
            {/* Color Tokens */}
            <div className="ds-card">
              <div className="ds-card-head">
                <h3>Colour tokens</h3>
                <span className="ds-card-hint">Click any swatch to copy hex</span>
              </div>
              <div className="swatch-grid">
                {DESIGN_TOKENS_PREVIEW.map((item) => {
                  const hex = theme === 'dark' ? item.darkHex : item.lightHex;
                  const isCopied = copiedToken === item.token;
                  return (
                    <button
                      key={item.token}
                      type="button"
                      className="swatch-btn"
                      onClick={() => handleSwatchClick(item)}
                      aria-label={`Copy ${item.name} color ${hex}`}
                    >
                      <span
                        className="swatch-box"
                        style={{ background: item.cssVar }}
                      >
                        {isCopied ? (
                          <Check
                            size={16}
                            color={
                              item.name === 'Soft' || item.name === 'Canvas'
                                ? 'var(--text)'
                                : '#ffffff'
                            }
                          />
                        ) : (
                          <Copy
                            size={13}
                            style={{
                              opacity: 0.45,
                              color:
                                item.name === 'Soft' || item.name === 'Canvas'
                                  ? 'var(--text)'
                                  : '#ffffff',
                            }}
                          />
                        )}
                      </span>
                      <span className="swatch-name">{item.name}</span>
                      <span className="swatch-hex">{hex}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Typography */}
            <div className="ds-card">
              <div className="ds-card-head">
                <h3>Typography scale</h3>
                <span className="ds-card-hint">Fraunces + Inter + JetBrains Mono</span>
              </div>
              <div className="type-specimen">
                <div
                  className="type-display"
                  style={{ fontSize: `${sampleSize}px` }}
                >
                  Fraunces Display
                </div>
                <div style={{ fontSize: 15.5, color: 'var(--text-secondary)' }}>
                  Inter for body text: calm, legible, neutral.
                </div>
                <div
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: 12.5,
                    color: 'var(--muted)',
                  }}
                >
                  JetBrains Mono for tokens, indices &amp; metadata.
                </div>
              </div>
              <div className="type-controls">
                <label htmlFor="type-size-slider">Size: {sampleSize}px</label>
                <input
                  id="type-size-slider"
                  type="range"
                  min="22"
                  max="44"
                  value={sampleSize}
                  onChange={(e) => setSampleSize(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Interactive Components */}
            <div className="ds-card">
              <div className="ds-card-head">
                <h3>Components</h3>
                <span className="ds-card-hint">Real focus &amp; disabled states</span>
              </div>
              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={demoDisabled}
                >
                  Primary
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={demoDisabled}
                >
                  Secondary
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={demoDisabled}
                >
                  Ghost
                </button>
              </div>
              <input
                className="field"
                type="text"
                aria-label="Sample input field demonstrating focus ring"
                placeholder="Input field with clear focus state"
                disabled={demoDisabled}
              />
              <div className="toggle-demo-row">
                <span>Preview disabled state</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={demoDisabled}
                  aria-label="Toggle disabled state preview"
                  className="switch-btn"
                  onClick={() => setDemoDisabled((prev) => !prev)}
                >
                  <span className="switch-thumb" />
                </button>
              </div>
            </div>

            {/* Usability Principles */}
            <div className="ds-card">
              <div className="ds-card-head">
                <h3>Usability principles</h3>
                <span className="ds-card-hint">Built into every view</span>
              </div>
              <ul className="check-list">
                {USABILITY_PRINCIPLES.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={18} className="check-icon" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
