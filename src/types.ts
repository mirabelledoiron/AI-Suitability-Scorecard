export type OptionScore = 1 | 3 | 5;

export type CategoryKey = 'no-fit' | 'automation' | 'ai-assisted' | 'ai-system';

export type CurrentView = number | 'summary' | 'methodology' | 'home';

export interface WorkflowOption {
  label: string;
  score: OptionScore;
}

export interface Criterion {
  id: number;
  title: string;
  risk: boolean;
  sub: string;
  opts: WorkflowOption[];
}

export interface Workflow {
  id: number;
  group: string;
  title: string;
  desc: string;
}

export interface WorkflowsJson {
  workflows: Workflow[];
  context: Record<string, WorkflowContextEntry>;
}

export interface WorkflowContextEntry {
  intro: string;
  hints: Record<number, string>;
}

export interface ResultExamples {
  tools: string[];
  flow: string;
  note: string;
}

export interface Result {
  tag: string;
  title: string;
  body: string;
  examples: ResultExamples;
}

export type Answers = Record<number, Record<number, OptionScore>>;

export interface CategoryResult {
  category: CategoryKey;
  override: boolean;
}
