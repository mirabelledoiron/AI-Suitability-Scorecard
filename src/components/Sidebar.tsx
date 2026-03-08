import type { Workflow, Answers, CurrentView, CategoryKey } from '../types';
import { totalScore, getCategory } from '../logic';
import { CATEGORY_COLORS, DEFAULT_COLORS } from '../categoryColors';
import { CRITERIA } from '../data';

interface SidebarProps {
  workflows: Workflow[];
  answers: Answers;
  current: CurrentView;
  onSelect: (view: CurrentView) => void;
  isOpen: boolean;
  onClose: () => void;
}

function getBadgeStyle(wfId: number, answers: Answers): React.CSSProperties {
  const wfAnswers = answers[wfId];
  const answeredCount = wfAnswers ? Object.keys(wfAnswers).length : 0;
  if (answeredCount < CRITERIA.length) {
    return { background: DEFAULT_COLORS.bg, color: DEFAULT_COLORS.dark };
  }
  const score = totalScore(wfId, answers);
  const { category } = getCategory(score, wfAnswers);
  const colors = CATEGORY_COLORS[category as CategoryKey];
  return { background: colors.bg, color: colors.dark };
}

function getBadgeLabel(wfId: number, answers: Answers): string {
  const wfAnswers = answers[wfId];
  const answeredCount = wfAnswers ? Object.keys(wfAnswers).length : 0;
  if (answeredCount === 0) return '—';
  return String(totalScore(wfId, answers));
}

export default function Sidebar({ workflows, answers, current, onSelect, isOpen, onClose }: SidebarProps) {
  // Derive ordered unique groups from the workflow list
  const groups = Array.from(new Set(workflows.map(wf => wf.group)));

  return (
    <nav className={`sidebar${isOpen ? ' sidebar--open' : ''}`}>
      {/* Mobile close button */}
      <button className="sidebar-close" aria-label="Close menu" onClick={onClose}>
        ✕
      </button>

      {groups.map((group, groupIdx) => {
        const groupWorkflows = workflows.filter(wf => wf.group === group);
        return (
          <div key={group}>
            {groupIdx > 0 && <div className="sidebar-divider" />}
            <div className="sidebar-label">{group}</div>
            {groupWorkflows.map(wf => (
              <button
                key={wf.id}
                className={`wf-btn${current === wf.id ? ' active' : ''}`}
                onClick={() => onSelect(wf.id)}
              >
                <span>{wf.title}</span>
                <span className="wf-badge" style={getBadgeStyle(wf.id, answers)}>
                  {getBadgeLabel(wf.id, answers)}
                </span>
              </button>
            ))}
          </div>
        );
      })}

      <div className="sidebar-divider" />

      <button
        className={`summary-btn${current === 'summary' ? ' active' : ''}`}
        onClick={() => onSelect('summary')}
      >
        <span>⊞</span>
        <span>Summary View</span>
      </button>

      <button
        className={`summary-btn${current === 'methodology' ? ' active' : ''}`}
        onClick={() => onSelect('methodology')}
      >
        <span>?</span>
        <span>Scoring Methodology</span>
      </button>
    </nav>
  );
}
