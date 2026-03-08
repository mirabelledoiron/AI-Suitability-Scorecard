import type { Workflow, Answers } from './types';
import { CRITERIA, RESULTS } from './data';
import { totalScore, getCategory } from './logic';

function csvEscape(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function downloadCSV(workflows: Workflow[], answers: Answers): void {
  const date = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD

  const headers = [
    'Date',
    'Group',
    'Workflow',
    'Score',
    'Out of',
    'Category',
    'Risk Override',
    ...CRITERIA.map(c => `Q${c.id}: ${c.title}`),
  ];

  const rows = workflows.map(wf => {
    const wfAnswers = answers[wf.id] ?? {};
    const answered = Object.keys(wfAnswers).length;
    const score = totalScore(wf.id, answers);

    if (answered < CRITERIA.length) {
      return [
        date,
        wf.group,
        wf.title,
        score > 0 ? score : '',
        40,
        'Incomplete',
        '',
        ...CRITERIA.map(c => wfAnswers[c.id] ?? ''),
      ];
    }

    const { category, override } = getCategory(score, wfAnswers as Record<number, 1 | 3 | 5>);
    const result = RESULTS[category];

    return [
      date,
      wf.group,
      wf.title,
      score,
      40,
      result.tag,
      override ? 'Yes' : 'No',
      ...CRITERIA.map(c => wfAnswers[c.id] ?? ''),
    ];
  });

  const csv = [headers, ...rows]
    .map(row => row.map(cell => csvEscape(cell as string | number)).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ai-scorecard-${date}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
