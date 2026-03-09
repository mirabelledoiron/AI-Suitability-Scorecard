import { useState, useEffect, useCallback } from 'react';
import type { Answers, CurrentView, OptionScore, Workflow, WorkflowContextEntry, WorkflowsJson } from './types';
import { CRITERIA, RESULTS } from './data';
import Sidebar from './components/Sidebar';
import WorkflowView from './components/WorkflowView';
import SummaryView from './components/SummaryView';
import MethodologyView from './components/MethodologyView';
import HomePage from './components/HomePage';
import { downloadCSV } from './report';

const LS_ANSWERS_KEY = 'scorecard-answers-v1';
const LS_VIEW_KEY = 'scorecard-view-v1';

function loadAnswers(): Answers {
  try {
    const raw = localStorage.getItem(LS_ANSWERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Record<string, number>>;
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
    if (!raw) return 'home';
    const parsed = JSON.parse(raw) as CurrentView;
    if (parsed === 'summary' || parsed === 'methodology' || parsed === 'home') return parsed;
    if (typeof parsed === 'number' && parsed >= 1) return parsed;
    return 'home';
  } catch {
    return 'home';
  }
}

export default function App() {
  const [answers, setAnswers] = useState<Answers>(loadAnswers);
  const [current, setCurrent] = useState<CurrentView>(loadView);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [context, setContext] = useState<Record<number, WorkflowContextEntry>>({});
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(LS_ANSWERS_KEY, JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem(LS_VIEW_KEY, JSON.stringify(current));
  }, [current]);

  useEffect(() => {
    fetch('/workflows.json')
      .then(r => r.json())
      .then((data: WorkflowsJson) => {
        setWorkflows(data.workflows);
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

  // Close sidebar on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setSidebarOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function handleAnswer(wfId: number, criterionId: number, score: OptionScore) {
    setAnswers(prev => ({
      ...prev,
      [wfId]: { ...(prev[wfId] ?? {}), [criterionId]: score },
    }));
  }

  const handleSelect = useCallback((view: CurrentView) => {
    setCurrent(view);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
      <div className="layout">
        <aside className="sidebar" />
        <div className="main" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: '#aaa', fontSize: '14px' }}>Loading workflows…</p>
        </div>
      </div>
    );
  }

  const currentWorkflow =
    typeof current === 'number'
      ? workflows.find(wf => wf.id === current) ?? null
      : null;

  const currentTitle =
    currentWorkflow?.title ??
    (current === 'summary' ? 'Summary' : current === 'methodology' ? 'Scoring Methodology' : 'AI Suitability Scorecard');

  return (
    <div className="layout">
      {/* Mobile top bar */}
      <header className="mobile-topbar">
        <button
          className="hamburger"
          aria-label="Open menu"
          onClick={() => setSidebarOpen(true)}
        >
          <span /><span /><span />
        </button>
        <span className="mobile-title">{currentTitle}</span>
      </header>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        workflows={workflows}
        answers={answers}
        current={current}
        onSelect={handleSelect}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="content">
        {current === 'home' && (
          <HomePage onEnter={() => handleSelect(1)} />
        )}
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
