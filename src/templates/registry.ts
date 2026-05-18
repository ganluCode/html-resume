import { ClassicTemplate, TemplateProps } from './classic/ClassicTemplate';
import AiBuilderTemplate from './ai-builder/AiBuilderTemplate';
import React from 'react';

export type ResumeTemplate = React.FC<TemplateProps>;

export const templateRegistry: Record<string, ResumeTemplate> = {
  classic: ClassicTemplate,
  'ai-builder': AiBuilderTemplate as unknown as ResumeTemplate,
};
