export type SectionType =
  | 'header'
  | 'richtext'
  | 'timeline'
  | 'tags'
  | 'rated-list'
  | 'bullet-list'
  | 'key-value';

export interface SectionDef {
  id: string;
  title: string;
  type: SectionType;
  order: number;
}

export interface ValidationError {
  file: string;
  path: string;
  message: string;
}

export type ResumeData = Record<string, unknown>;
