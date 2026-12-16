/* Shapes of Sina's content. The build checks every lecture against these (build/validate.mjs),
   so a broken question or card stops the build instead of breaking a page. */

export interface Mcq {
  q: string;
  options: string[];
  /** single answer: index into options */
  answer?: number;
  /** several right answers (multi: true): indexes into options */
  answers?: number[];
  multi?: boolean;
  why: string;
  /** one note per option: why it is right or wrong */
  notes?: string[];
  whyNot?: string[];
  slides?: { src: string; lec?: string; n?: number }[];
  refs?: unknown[];
  tags?: string[];
  level?: string;
  sec?: string;
  links?: string[];
  img?: string;
  hint?: string;
  target?: string;
  [extra: string]: unknown;
}

export interface Card {
  id: string;
  type: string;
  front: string;
  /** not needed for cloze cards: the answer is the {{cN::...}} text */
  back?: string;
  target?: string;
  /** cloze number shown on this card (cloze cards) */
  k?: number;
  /** "why" list under the answer: a string, or [item, reason] pairs */
  extra?: string | [string, string][];
  /** slide picture(s) under the answer, paths under files/ */
  img?: string | string[];
  /** fact that came up in past papers */
  pp?: boolean;
}

export interface Lecture {
  id: string;
  subject: string;
  group: string;
  title: string;
  summary: unknown[];
  mcqs: Mcq[];
  cards: Card[];
  picMcqs?: Mcq[];
  visual?: Record<string, unknown>;
  [extra: string]: unknown;
}

export interface Subject {
  id: string;
  name: string;
  semester: string;
  status: string;
  program: string;
  groups: { name: string; items: { id: string }[] }[];
  [extra: string]: unknown;
}

export interface PackFile { f: string; b: number }
export interface Manifest {
  core: PackFile;
  packs: Record<string, PackFile>;
  programs: Record<string, string[]>;
  /** lecture id -> [subject id, title] */
  lec: Record<string, [string, string]>;
  v: string;
}

/** window.SINA once the loader has run */
export interface SinaData {
  lectures: Record<string, Lecture & { _stub?: boolean }>;
  hl: Record<string, unknown>;
  subjects?: Subject[];
  papers?: { id: string; questions?: Mcq[]; _qs?: number; [k: string]: unknown }[];
  paperQs?: Record<string, Mcq[]>;
  manifest?: Manifest;
  program?: string | null;
  loadedSubjects: Record<string, 1>;
  yearReady?: boolean;
  whenYear?: () => Promise<void>;
  loadSubjects?: (ids: string[]) => Promise<void>;
  _reasonReset?: () => void;
  [k: string]: unknown;
}
