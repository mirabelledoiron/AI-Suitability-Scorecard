import { useState, useEffect } from 'react';
import type { Answers, CurrentView, OptionScore, Workflow, WorkflowContextEntry, WorkflowsJson } from './types';
import { CRITERIA, RESULTS } from './data';
import Sidebar from './components/Sidebar';
import WorkflowView from './components/WorkflowView';
import SummaryView from './components/SummaryView';
import MethodologyView from './components/MethodologyView';
import { downloadCSV } from './report';

const LS_ANSWERS_KEY = 'scorecard-answers-v1';
const LS_VIEW_KEY = 'scorecard-view-v1';

function loadAnswers(): Answers {
  try {
    const raw = localStorage.getItem(LS_ANSWERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Record<string, number>>;
    // Rehydrate as Record<number, Record<number, OptionScore>>
    const result: Answers = {};
    for (const wfId of Object.keys(parsed)) {
      result[Number(wfId)] = {};
      for (const cId of Object.keys(parsed[wfId])) {
        const score = parsed[wfId][cId];
        if (score === 1 || score === 3 || score === 5) {
          result[Number(wfId)][Number(cId)] = score;
        }
      }
    }
    return result;
  } catch {
    return {};
  }
}

function loadView(): CurrentView {
  try {
    const raw = localStorage.getItem(LS_VIEW_KEY);
    if (!raw) return 1;
    const parsed = JSON.parse(raw) as CurrentView;
    if (parsed === 'summary' || parsed === 'methodology') return parsed;
    if (typeof parsed === 'number' && parsed >= 1) return parsed;
    return 1;
  } catch {
    return 1;
  }
}

export default function App() {
  const [answers, setAnswers] = useState<Answers>(loadAnswers);
  const [current, setCurrent] = useState<CurrentView>(loadView);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [context, setContext] = useState<Record<number, WorkflowContextEntry>>({});
  const [loading, setLoading] = useState(true);

  // Persist answers to localStorage
  useEffect(() => {
    localStorage.setItem(LS_ANSWERS_KEY, JSON.stringify(answers));
  }, [answers]);

  // Persist current view to localStorage
  useEffect(() => {
    localStorage.setItem(LS_VIEW_KEY, JSON.stringify(current));
  }, [current]);

  // Load workflows from JSON
  useEffect(() => {
    fetch('/workflows.json')
      .then(r => r.json())
      .then((data: WorkflowsJson) => {
        setWorkflows(data.workflows);
        // Convert string keys to number keys for context
        const ctx: Record<number, WorkflowContextEntry> = {};
        for (const [k, v] of Object.entries(data.context)) {
          const numKey = Number(k);
          ctx[numKey] = {
            intro: v.intro,
            hints: Object.fromEntries(
              Object.entries(v.hints).map(([hk, hv]) => [Number(hk), hv])
            ),
          };
        }
        setContext(ctx);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function handleAnswer(wfId: number, criterionId: number, score: OptionScore) {
    setAnswers(prev => ({
      ...prev,
      [wfId]: {
        ...(prev[wfId] ?? {}),
        [criterionId]: score,
      },
    }));
  }

  function handleSelect(view: CurrentView) {
    setCurrent(view);
    window.scrollTo(0, 0);
  }

  if (loading) {
    return (
      <div className="layout">
        <aside className="sidebar" />
        <div className="main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>Loading workflows…</p>
        </div>
      </div>
    );
  }

  const currentWorkflow =
    typeof current === 'number'
      ? workflows.find(wf => wf.id === current) ?? null
      : null;

  return (
    <div className="layout">
      <Sidebar
        workflows={workflows}
        answers={answers}
        current={current}
        onSelect={handleSelect}
      />
      <div>
        {current === 'summary' && (
          <SummaryView
            workflows={workflows}
            answers={answers}
            onSelect={handleSelect}
            onDownload={() => downloadCSV(workflows, answers)}
          />
        )}
        {current === 'methodology' && <MethodologyView />}
        {typeof current === 'number' && currentWorkflow && (
          <WorkflowView
            workflow={currentWorkflow}
            context={context[currentWorkflow.id]}
            answers={answers}
            onAnswer={handleAnswer}
            criteria={CRITERIA}
            results={RESULTS}
          />
        )}
      </div>
    </div>
  );
}
