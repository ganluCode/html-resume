import { ClassicTemplate, TemplateProps } from './classic/ClassicTemplate';
import React from 'react';

export type ResumeTemplate = React.FC<TemplateProps>;

export const templateRegistry: Record<string, ResumeTemplate> = {
  classic: ClassicTemplate,
};
