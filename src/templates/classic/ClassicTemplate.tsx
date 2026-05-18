import { Document, Page } from '@react-pdf/renderer';
import { SectionDef, ResumeData } from '../../data/types';
import { ThemeTokens } from '../../theme/tokens';
import { blockRegistry } from '../../blocks/registry';

export interface TemplateProps {
  sections: SectionDef[];
  data: ResumeData;
  theme: ThemeTokens;
}

export function ClassicTemplate({ sections, data, theme }: TemplateProps) {
  const sorted = [...sections].sort((a, b) => a.order - b.order);

  return (
    <Document>
      <Page
        size="A4"
        style={{
          fontFamily: theme.font.family,
          padding: theme.page.margin,
          color: theme.color.text,
        }}
      >
        {sorted.map((section) => {
          const Block = blockRegistry[section.type];
          return (
            <Block
              key={section.id}
              section={section}
              data={data[section.id]}
              theme={theme}
            />
          );
        })}
      </Page>
    </Document>
  );
}
