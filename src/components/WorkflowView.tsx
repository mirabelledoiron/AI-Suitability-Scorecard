import type { Workflow, Answers, OptionScore, WorkflowContextEntry, Criterion, Result, CategoryKey } from '../types';
import { totalScore, getCategory } from '../logic';
import { getCategoryColors } from '../categoryColors';

interface WorkflowViewProps {
  workflow: Workflow;
  context: WorkflowContextEntry | undefined;
  answers: Answers;
  onAnswer: (wfId: number, criterionId: number, score: OptionScore) => void;
  criteria: Criterion[];
  results: Record<CategoryKey, Result>;
}

export default function WorkflowView({ workflow, context, answers, onAnswer, criteria, results }: WorkflowViewProps) {
  const wfAnswers = answers[workflow.id] ?? {};
  const answeredCount = Object.keys(wfAnswers).length;
  const totalCriteria = criteria.length;
  const allAnswered = answeredCount === totalCriteria;
  const score = totalScore(workflow.id, answers);
  const maxScore = totalCriteria * 5;

  const { category, override } = allAnswered
    ? getCategory(score, wfAnswers as Record<number, 1 | 3 | 5>)
    : { category: null, override: false };

  const colors = getCategoryColors(category);
  const result = category ? results[category] : null;

  const fillPercent = allAnswered ? Math.round((score / maxScore) * 100) : 0;

  return (
    <div className="main">
      <h1 className="page-title">{workflow.title}</h1>
      <p className="page-desc">{workflow.desc}</p>

      {/* Score header */}
      <div className="score-header">
        <div className="score-big" style={{ color: allAnswered ? colors.color : '#ddd' }}>
          {score}
          <span className="score-denom">/{maxScore}</span>
        </div>
        <div className="score-track">
          <div
            className="score-fill"
            style={{
              width: `${fillPercent}%`,
              background: allAnswered ? colors.color : '#ddd',
            }}
          />
        </div>
        <div className="score-status">
          {answeredCount}/{totalCriteria} answered
        </div>
      </div>

      {/* Result card (only when all answered) */}
      {allAnswered && result && (
        <>
          <div
            className="result-card"
            style={{
              background: colors.bg,
              borderColor: colors.color + '33',
            }}
          >
            <div className="result-tag" style={{ color: colors.dark }}>
              {result.tag}
            </div>
            <div className="result-title" style={{ color: colors.dark }}>
              {result.title}
            </div>
            <div className="result-body" style={{ color: colors.dark }}>
              {result.body}
            </div>
            {override && (
              <div className="result-override" style={{ color: colors.dark }}>
                Risk override applied: no human review + serious consequence downgraded this result one category.
              </div>
            )}
          </div>

          <div className="result-examples">
            <div className="result-examples-title">How this looks in practice</div>
            <div className="result-examples-row">
              <div>
                <div className="result-examples-col-label">Tools to consider</div>
                <div className="result-examples-tools">
                  {result.examples.tools.map(tool => (
                    <span key={tool} className="tool-chip">{tool}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="result-examples-col-label">Suggested flow</div>
                <div className="result-examples-flow">{result.examples.flow}</div>
              </div>
            </div>
            <div className="result-examples-note">{result.examples.note}</div>
          </div>
        </>
      )}

      {/* Workflow context intro */}
      {context && (
        <div className="context-intro">{context.intro}</div>
      )}

      {/* Criteria cards */}
      {criteria.map(criterion => {
        const selected = wfAnswers[criterion.id];
        const hint = context?.hints[criterion.id];

        return (
          <div key={criterion.id} className="criteria-card">
            <div className="criteria-header">
              <span className="criteria-num">{criterion.id}</span>
              <span className="criteria-title">{criterion.title}</span>
              {criterion.risk && (
                <span className="risk-badge">Risk factor</span>
              )}
            </div>

            <div className="criteria-sub">{criterion.sub}</div>

            {hint && (
              <div className="context-hint">{hint}</div>
            )}

            <div className="opts-list">
              {criterion.opts.map(opt => {
                const isSelected = selected === opt.score;
                return (
                  <label
                    key={opt.score}
                    className="opt-label"
                    style={
                      isSelected
                        ? {
                            background: colors.bg,
                            borderColor: colors.color,
                          }
                        : {}
                    }
                  >
                    <input
                      type="radio"
                      className="opt-radio"
                      name={`wf-${workflow.id}-q-${criterion.id}`}
                      checked={isSelected}
                      onChange={() => onAnswer(workflow.id, criterion.id, opt.score)}
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
