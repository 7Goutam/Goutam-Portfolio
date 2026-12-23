import { Award, Code2, GraduationCap, Users } from 'lucide-react';
import { CREDENTIALS, SKILL_GROUPS } from '../data/portfolio.js';
import { Reveal } from './Reveal.jsx';

const CREDENTIAL_ICONS = {
  Certification: Award,
  Coursework: GraduationCap,
  Recognition: Code2,
  Leadership: Users,
};

export function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <div className="section-header">
          <div>
            <p className="section-kicker">Skills</p>
            <h2 className="section-title">Tools I work with</h2>
          </div>
          <p className="section-subtitle">
            Grounded in React.js and modern frontend engineering, steadily expanding into UX
            research, wireframing, and accessibility.
          </p>
        </div>

        <Reveal>
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="skill-card" key={group.id}>
                <h3>{group.title}</h3>
                <p>{group.subtitle}</p>
                <div className="chips">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`chip ${group.variant === 'dashed' ? 'chip-learning' : ''}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="credentials-grid">
            {CREDENTIALS.map((cred) => {
              const Icon = CREDENTIAL_ICONS[cred.type] || Award;
              return (
                <div className="credential-item" key={cred.title}>
                  <span className="credential-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <span className="credential-type">{cred.type}</span>
                    <div className="credential-title">{cred.title}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
