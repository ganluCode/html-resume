import React, { useState } from 'react';
import { exportPdf } from '../export/exportPdf';

export type TemplateId = 'classic' | 'ai-builder';

interface ToolbarProps {
  doc?: React.ReactElement;
  name?: string;
  selectedTemplate: TemplateId;
  onTemplateChange: (template: TemplateId) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ doc, name, selectedTemplate, onTemplateChange }) => {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (exporting || !doc) return;
    setExporting(true);
    try {
      const fileName = name ? `${name}-简历.pdf` : 'resume.pdf';
      await exportPdf(doc, fileName);
    } finally {
      setExporting(false);
    }
  };

  const canExport = !!doc && !exporting;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '8px 16px',
      backgroundColor: '#f5f5f5',
      borderBottom: '1px solid #ddd',
    }}>
      <div style={{ display: 'flex' }}>
        <button
          onClick={() => onTemplateChange('classic')}
          style={{
            padding: '5px 12px',
            backgroundColor: selectedTemplate === 'classic' ? '#1a73e8' : '#fff',
            color: selectedTemplate === 'classic' ? '#fff' : '#555',
            border: '1px solid #1a73e8',
            borderRadius: '4px 0 0 4px',
            cursor: 'pointer',
            fontSize: '13px',
          }}
        >
          Classic
        </button>
        <button
          onClick={() => onTemplateChange('ai-builder')}
          style={{
            padding: '5px 12px',
            backgroundColor: selectedTemplate === 'ai-builder' ? '#1a73e8' : '#fff',
            color: selectedTemplate === 'ai-builder' ? '#fff' : '#555',
            border: '1px solid #1a73e8',
            borderLeft: 'none',
            borderRadius: '0 4px 4px 0',
            cursor: 'pointer',
            fontSize: '13px',
          }}
        >
          AI Builder
        </button>
      </div>

      <button
        onClick={handleExport}
        disabled={!canExport}
        style={{
          padding: '6px 16px',
          backgroundColor: !canExport ? '#aaa' : '#1a73e8',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: !canExport ? 'not-allowed' : 'pointer',
          fontSize: '14px',
        }}
      >
        {exporting ? '导出中...' : '导出 PDF'}
      </button>
    </div>
  );
};
