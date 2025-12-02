import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface DocumentPreviewProps {
  content: string;
  previewRef: React.RefObject<HTMLDivElement>;
  imageMap?: {[key: string]: string};
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ content, previewRef, imageMap = {} }) => {
  // 替换相对路径的图片为 base64
  const processedContent = React.useMemo(() => {
    let processed = content;

    // 替换所有相对路径的图片
    for (const [path, base64] of Object.entries(imageMap)) {
      if (base64) {
        const regex = new RegExp(`!\\[([^\\]]*)\\]\\(${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g');
        processed = processed.replace(regex, `![$1](${base64})`);
      }
    }

    return processed;
  }, [content, imageMap]);

  return (
    <div className="flex flex-col h-full bg-gray-100 overflow-y-auto custom-scrollbar relative">
       <div className="flex items-center justify-between px-4 py-2 bg-white/50 backdrop-blur-sm border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wider font-semibold sticky top-0 z-10">
        <span>Preview</span>
        <span>A4 Layout</span>
      </div>

      <div className="flex-1 p-8 sm:p-12 flex justify-center min-h-0">
        {/* The ID 'pdf-content' is used by html2pdf to target this specific container */}
        <div
          ref={previewRef}
          id="pdf-content"
          className="print-preview relative"
        >
           <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {processedContent}
            </ReactMarkdown>
           </div>

           {/* Watermark style decoration for preview (hidden in print if desired, but we keep it simple) */}
           <div className="absolute bottom-8 right-8 opacity-10 pointer-events-none select-none">
             <div className="text-4xl font-black text-gray-900">PREVIEW</div>
           </div>
        </div>
      </div>
    </div>
  );
};