import React, { useState } from 'react';
import { exportPdf } from '../export/exportPdf';

interface ToolbarProps {
  doc: React.ReactElement;
  name?: string;
}

export const Toolbar: React.FC<ToolbarProps> = ({ doc, name }) => {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const fileName = name ? `${name}-简历.pdf` : 'resume.pdf';
      await exportPdf(doc, fileName);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '8px 16px',
      backgroundColor: '#f5f5f5',
      borderBottom: '1px solid #ddd',
    }}>
      <button
        onClick={handleExport}
        disabled={exporting}
        style={{
          padding: '6px 16px',
          backgroundColor: exporting ? '#aaa' : '#1a73e8',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: exporting ? 'not-allowed' : 'pointer',
          fontSize: '14px',
        }}
      >
        {exporting ? '导出中...' : '导出 PDF'}
      </button>
    </div>
  );
};
