import type { SectionDef, ResumeData, ValidationError } from './types';
import { validateSchema, validateData } from '../schema/validate';

import workingSchema from '../../resume/schema.json';
import resumeData from '../../resume/resume.json';

export type LoadResult =
  | { ok: true; schema: object; sections: SectionDef[]; data: ResumeData }
  | { ok: false; errors: ValidationError[] };

export function loadResume(): LoadResult {
  const schemaErrors = validateSchema(workingSchema);
  if (schemaErrors.length > 0) {
    return { ok: false, errors: schemaErrors };
  }

  const dataErrors = validateData(resumeData, workingSchema);
  if (dataErrors.length > 0) {
    return { ok: false, errors: dataErrors };
  }

  const sections = [...(workingSchema.sections as SectionDef[])].sort(
    (a, b) => a.order - b.order,
  );

  return {
    ok: true,
    schema: workingSchema,
    sections,
    data: resumeData as ResumeData,
  };
}
