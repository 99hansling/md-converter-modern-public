import React from 'react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col h-full bg-[#1e293b]">
      <div className="flex items-center justify-between px-4 py-2 bg-[#0f172a] text-gray-400 text-xs uppercase tracking-wider font-semibold border-b border-gray-800">
        <span>Editor</span>
        <span>Markdown</span>
      </div>
      <textarea
        className="flex-1 w-full h-full bg-[#1e293b] text-gray-300 p-6 resize-none focus:outline-none font-mono text-sm leading-relaxed custom-scrollbar"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="# Start typing your markdown here..."
        spellCheck={false}
      />
    </div>
  );
};