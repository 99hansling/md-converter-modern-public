import React from 'react';
import { FileText, Download, FileDown, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onExportPDF: () => void;
  onExportMD: () => void;
  onReset: () => void;
  onUpload: () => void;
  isGenerating: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onExportPDF, onExportMD, onReset, onUpload, isGenerating }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-brand-500 rounded-lg text-white">
          <FileText size={24} />
        </div>
        <div>
          <h1 className="text-lg font-bold text-gray-900 leading-tight">MD to PDF Pro</h1>
          <p className="text-xs text-gray-500">Professional Document Converter</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onUpload}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors shadow-sm"
          title="Upload Markdown file"
        >
          <FileText size={18} />
          <span className="hidden sm:inline">Upload MD</span>
        </button>

        <button
          onClick={onReset}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          title="Reset to default example"
        >
          <RefreshCw size={18} />
        </button>

        <div className="h-6 w-px bg-gray-200 mx-1" />

        <button
          onClick={onExportMD}
          className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors shadow-sm"
          title="Save source Markdown file"
        >
          <FileDown size={18} />
          <span className="hidden sm:inline">Save MD</span>
        </button>

        <button
          onClick={onExportPDF}
          disabled={isGenerating}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg transition-all shadow-md
            ${isGenerating
              ? 'bg-brand-400 cursor-not-allowed'
              : 'bg-brand-600 hover:bg-brand-700 hover:shadow-lg active:scale-95'
            }`}
          title="Export as PDF Document"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <Download size={18} />
              <span>Export PDF</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};