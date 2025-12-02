import React, { useState, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { MarkdownEditor } from './components/MarkdownEditor';
import { DocumentPreview } from './components/DocumentPreview';
import { DEFAULT_MARKDOWN } from './constants';

function App() {
  const [markdown, setMarkdown] = useState<string>(DEFAULT_MARKDOWN);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imageMap, setImageMap] = useState<{[key: string]: string}>({});
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the content to the default example?')) {
      setMarkdown(DEFAULT_MARKDOWN);
      setImageMap({});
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
    setIsGenerating(true);

    try {
      const title = getDocumentTitle();

      // 调用后端 API 生成 PDF
      const response = await fetch('http://localhost:3001/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          markdown: markdown,
          title: title,
          images: imageMap
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      const data = await response.json();

      // 下载生成的 PDF
      const downloadUrl = `http://localhost:3001${data.downloadUrl}`;
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = data.fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      alert('PDF generated successfully!');

    } catch (error) {
      console.error('PDF Generation Error:', error);
      alert('Failed to generate PDF. Please make sure the server is running.');
    } finally {
      setIsGenerating(false);
    }
  }, [markdown, imageMap, getDocumentTitle]);

  // 处理文件读取
  const processMarkdownFile = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      setMarkdown(text);

      // 提取 markdown 中的图片路径
      const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
      const images: {[key: string]: string} = {};
      let match;

      while ((match = imageRegex.exec(text)) !== null) {
        const imagePath = match[2];
        // 只处理相对路径（不是 http/https/data:）
        if (!imagePath.startsWith('http') && !imagePath.startsWith('data:')) {
          images[imagePath] = ''; // 占位，稍后处理
        }
      }

      setImageMap(images);
      alert(`Markdown file loaded: ${file.name}\nFound ${Object.keys(images).length} image references.`);
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Failed to read markdown file');
    }
  }, []);

  // 处理拖放
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const items = Array.from(e.dataTransfer.items);
    const files = Array.from(e.dataTransfer.files);
    const mdFile = files.find(f => f.name.endsWith('.md') || f.type === 'text/markdown');

    if (!mdFile) {
      alert('Please drop a markdown (.md) file');
      return;
    }

    // 处理 markdown 文件
    const text = await mdFile.text();
    setMarkdown(text);

    // 查找相对路径的图片
    const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    const newImageMap: {[key: string]: string} = {};
    const allImagePaths: string[] = [];
    let match;

    while ((match = imageRegex.exec(text)) !== null) {
      const imagePath = match[2];
      // 只处理相对路径
      if (!imagePath.startsWith('http') && !imagePath.startsWith('data:') && !imagePath.startsWith('/')) {
        allImagePaths.push(imagePath);

        // 尝试在拖放的文件中找到对应的图片
        // 支持完整路径匹配（如 image/12.1甲方说明/01.png）
        const imageFileName = imagePath.split('/').pop() || imagePath;
        const imageFile = files.find(f => {
          // 精确匹配文件名
          if (f.name === imageFileName) return true;
          // 尝试匹配完整路径（从拖放的文件中）
          const relativePath = (f as any).webkitRelativePath || f.name;
          return relativePath.endsWith(imagePath) || relativePath === imagePath;
        });

        if (imageFile) {
          // 读取图片并转换为 base64
          const reader = new FileReader();
          await new Promise<void>((resolve) => {
            reader.onload = (event) => {
              if (event.target?.result) {
                newImageMap[imagePath] = event.target.result as string;
              }
              resolve();
            };
            reader.readAsDataURL(imageFile);
          });
        }
      }
    }

    setImageMap(newImageMap);

    const imageCount = Object.keys(newImageMap).length;
    const totalImageRefs = allImagePaths.length;

    if (imageCount > 0) {
      alert(`Markdown file loaded: ${mdFile.name}\n✅ 成功加载 ${imageCount}/${totalImageRefs} 张图片`);
    } else if (totalImageRefs > 0) {
      const missingImages = allImagePaths.slice(0, 5).join('\n- ');
      const moreCount = totalImageRefs > 5 ? `\n... 还有 ${totalImageRefs - 5} 张图片` : '';
      alert(`Markdown file loaded: ${mdFile.name}\n\n⚠️ 检测到 ${totalImageRefs} 个图片引用，但未找到对应文件。\n\n缺失的图片:\n- ${missingImages}${moreCount}\n\n提示：\n1. 请同时选中 MD 文件和 image 文件夹一起拖放\n2. 或者使用 Upload MD 按钮并配合后端 API 处理图片`);
    } else {
      alert(`Markdown file loaded: ${mdFile.name}`);
    }
  }, []);

  // 处理文件选择
  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processMarkdownFile(file);
    }
  }, [processMarkdownFile]);

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return (
    <div 
      className="h-screen w-screen flex flex-col bg-gray-50 overflow-hidden text-gray-900 font-sans"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <Header 
        onExportPDF={handleExportPDF} 
        onExportMD={handleExportMD}
        onReset={handleReset}
        onUpload={handleUploadClick}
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
            imageMap={imageMap}
          />
        </div>
      </main>

      {/* 拖放提示覆盖层 */}
      {isDragging && (
        <div className="fixed inset-0 bg-blue-500 bg-opacity-20 backdrop-blur-sm flex items-center justify-center z-50 pointer-events-none">
          <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
            <div className="text-6xl mb-4">📄</div>
            <div className="text-2xl font-bold text-gray-800 mb-2">Drop your Markdown file here</div>
            <div className="text-gray-600">You can also drop images along with the .md file</div>
          </div>
        </div>
      )}

      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,text/markdown"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
    </div>
  );
}

export default App;