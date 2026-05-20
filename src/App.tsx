import React, { useState } from 'react';
import { PDFViewer } from '@react-pdf/renderer'
import { loadResume } from './data/loadResume'
import ValidationPanel from './components/ValidationPanel'
import { Toolbar, TemplateId } from './components/Toolbar'
import { registerFonts } from './theme/fonts'
import { ClassicTemplate } from './templates/classic/ClassicTemplate'
import AiBuilderTemplate from './templates/ai-builder/AiBuilderTemplate'
import { defaultTheme } from './theme/tokens'

registerFonts()

const classicResult = loadResume()

export default function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>('ai-builder');

  if (selectedTemplate === 'classic' && !classicResult.ok) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
        <Toolbar
          selectedTemplate={selectedTemplate}
          onTemplateChange={setSelectedTemplate}
        />
        <ValidationPanel errors={classicResult.errors} />
      </div>
    )
  }

  let doc: React.ReactElement;
  let name: string | undefined;

  if (selectedTemplate === 'ai-builder') {
    doc = <AiBuilderTemplate />;
    name = undefined;
  } else {
    const { sections, data } = classicResult as Extract<typeof classicResult, { ok: true }>;
    const header = data['header'] as { name?: string } | undefined;
    name = header?.name;
    doc = <ClassicTemplate sections={sections} data={data} theme={defaultTheme} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Toolbar
        doc={doc}
        name={name}
        selectedTemplate={selectedTemplate}
        onTemplateChange={setSelectedTemplate}
      />
      <PDFViewer style={{ flex: 1, width: '100%' }}>
        {doc}
      </PDFViewer>
    </div>
  )
}
