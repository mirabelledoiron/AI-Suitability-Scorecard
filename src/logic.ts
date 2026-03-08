import type { Answers, CategoryKey, CategoryResult } from './types';

export function totalScore(wfId: number, answers: Answers): number {
  const wfAnswers = answers[wfId];
  if (!wfAnswers) return 0;
  return Object.values(wfAnswers).reduce((sum, score) => sum + score, 0);
}

export function getCategory(score: number, wfAnswers: Record<number, 1 | 3 | 5> | undefined): CategoryResult {
  let category: CategoryKey;

  if (score <= 16) {
    category = 'no-fit';
  } else if (score <= 24) {
    category = 'automation';
  } else if (score <= 32) {
    category = 'ai-assisted';
  } else {
    category = 'ai-system';
  }

  // Risk override: if answers[4] === 1 AND answers[6] === 1, downgrade one category
  const override =
    wfAnswers !== undefined &&
    wfAnswers[4] === 1 &&
    wfAnswers[6] === 1;

  if (override) {
    if (category === 'ai-system') {
      category = 'ai-assisted';
    } else if (category === 'ai-assisted') {
      category = 'automation';
    } else if (category === 'automation') {
      category = 'no-fit';
    }
  }

  return { category, override };
}

export const CATEGORY_ORDER: CategoryKey[] = ['no-fit', 'automation', 'ai-assisted', 'ai-system'];
