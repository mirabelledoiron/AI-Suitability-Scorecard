import { CRITERIA, RESULTS } from '../data';
import { CATEGORY_COLORS } from '../categoryColors';
import type { CategoryKey } from '../types';

const CATEGORY_KEYS: CategoryKey[] = ['no-fit', 'automation', 'ai-assisted', 'ai-system'];

const SCORE_RANGES: Record<CategoryKey, string> = {
  'no-fit': '8–16',
  'automation': '17–24',
  'ai-assisted': '25–32',
  'ai-system': '33–40',
};

export default function MethodologyView() {
  return (
    <div className="main">
      <h1 className="page-title">Scoring Methodology</h1>
      <p className="page-desc">How the AI suitability score works and what each result means.</p>

      <div className="methodology-section">
        <h2>How scoring works</h2>
        <p>
          Each of the 8 criteria is answered with one of three options: occasionally (1 point),
          regularly (3 points), or constantly/always (5 points). The maximum possible score is 40.
        </p>
        <p>
          Two criteria — human review and consequence severity — are flagged as risk factors.
          If both of those score 1 (no review, serious consequences), the result is downgraded
          one category regardless of the total score.
        </p>
      </div>

      <div className="methodology-section">
        <h2>Score thresholds</h2>
        <table className="methodology-table">
          <thead>
            <tr>
              <th>Score range</th>
              <th>Category</th>
              <th>What it means</th>
            </tr>
          </thead>
          <tbody>
            {CATEGORY_KEYS.map(key => {
              const colors = CATEGORY_COLORS[key];
              const result = RESULTS[key];
              return (
                <tr key={key}>
                  <td style={{ fontWeight: 600 }}>{SCORE_RANGES[key]}</td>
                  <td>
                    <span
                      style={{
                        background: colors.bg,
                        color: colors.dark,
                        padding: '2px 10px',
                        borderRadius: '20px',
                        fontSize: '11px',
                        fontWeight: 700,
                        display: 'inline-block',
                      }}
                    >
                      {result.tag}
                    </span>
                  </td>
                  <td style={{ color: '#555' }}>{result.title}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="methodology-section">
        <h2>The 8 criteria</h2>
        <ul className="methodology-criteria-list">
          {CRITERIA.map(criterion => (
            <li key={criterion.id} className="methodology-criteria-item">
              <span className="methodology-criteria-num">{criterion.id}</span>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>{criterion.title}</div>
                <div style={{ color: '#666', fontSize: '12px' }}>{criterion.sub}</div>
                {criterion.risk && (
                  <span
                    className="risk-badge"
                    style={{ display: 'inline-block', marginTop: 6 }}
                  >
                    Risk factor
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="methodology-section">
        <h2>What each result means</h2>
        {CATEGORY_KEYS.map(key => {
          const colors = CATEGORY_COLORS[key];
          const result = RESULTS[key];
          return (
            <div
              key={key}
              style={{
                background: colors.bg,
                border: `1px solid ${colors.color}33`,
                borderRadius: 12,
                padding: '18px 22px',
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: colors.dark,
                  marginBottom: 4,
                }}
              >
                {result.tag}
              </div>
              <div
                style={{
                  fontSize: '16px',
                  fontWeight: 700,
                  color: colors.dark,
                  marginBottom: 8,
                }}
              >
                {result.title}
              </div>
              <div style={{ fontSize: '14px', color: colors.dark, lineHeight: 1.6 }}>
                {result.body}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
