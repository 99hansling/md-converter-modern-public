import React, { useState, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { MarkdownEditor } from './components/MarkdownEditor';
import { DocumentPreview } from './components/DocumentPreview';
import { DEFAULT_MARKDOWN } from './constants';

function App() {
  const [markdown, setMarkdown] = useState<string>(DEFAULT_MARKDOWN);
  const [isGenerating, setIsGenerating] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the content to the default example?')) {
      setMarkdown(DEFAULT_MARKDOWN);
    }
  };

  const getDocumentTitle = useCallback(() => {
    // Extract the first H1 or use a default name
    const match = markdown.match(/^#\s+(.+)$/m);
    const title = match ? match[1].trim() : 'document';
    // Sanitize filename
    return title.replace(/[^a-z0-9\u4e00-\u9fa5\-_ ]/gi, '_').substring(0, 50);
  }, [markdown]);

  const handleExportMD = useCallback(() => {
    const filename = `${getDocumentTitle()}.md`;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [markdown, getDocumentTitle]);

  const handleExportPDF = useCallback(async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);

    try {
      const element = previewRef.current;
      const html2pdf = (window as any).html2pdf;

      if (!html2pdf) {
        alert('PDF generator library not loaded yet. Please refresh.');
        return;
      }

      const filename = `${getDocumentTitle()}.pdf`;

      const opt = {
        margin: [15, 15, 15, 15], // top, left, bottom, right in mm
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false, letterRendering: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };

      await html2pdf().set(opt).from(element).save();

    } catch (error) {
      console.error('PDF Generation Error:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [getDocumentTitle]);

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-50 overflow-hidden text-gray-900 font-sans">
      <Header 
        onExportPDF={handleExportPDF} 
        onExportMD={handleExportMD}
        onReset={handleReset}
        isGenerating={isGenerating}
      />
      
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Editor Section */}
        <div className="flex-1 min-h-[40vh] md:min-h-auto md:w-1/2 border-b md:border-b-0 md:border-r border-gray-700 z-0">
          <MarkdownEditor 
            value={markdown} 
            onChange={setMarkdown} 
          />
        </div>

        {/* Preview Section */}
        <div className="flex-1 min-h-[40vh] md:min-h-auto md:w-1/2 bg-gray-100 z-0">
          <DocumentPreview 
            content={markdown} 
            previewRef={previewRef} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;