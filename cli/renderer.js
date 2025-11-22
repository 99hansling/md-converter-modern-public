import React from 'react';
import ReactDOMServer from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/**
 * 将 Markdown 渲染为完整的 HTML 文档
 * 复用 Web 应用的渲染逻辑
 */
export async function renderMarkdownToHTML(markdown) {
  // 使用 react-markdown 渲染（与 Web 应用完全一致）
  const markdownComponent = React.createElement(ReactMarkdown, {
    remarkPlugins: [remarkGfm],
    children: markdown
  });

  // 渲染为 HTML 字符串
  const content = ReactDOMServer.renderToStaticMarkup(markdownComponent);

  // 生成完整的 HTML 文档（使用与 Web 应用一致的样式）
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Document</title>
  <style>
    /* 复用 Web 应用的预览样式 */
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
      line-height: 1.6;
      color: #1f2937;
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
      background: white;
    }

    /* 标题样式 */
    h1 {
      font-size: 2.25rem;
      font-weight: 700;
      margin: 2rem 0 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e5e7eb;
      color: #111827;
    }

    h2 {
      font-size: 1.875rem;
      font-weight: 600;
      margin: 1.75rem 0 1rem;
      padding-bottom: 0.25rem;
      border-bottom: 1px solid #e5e7eb;
      color: #1f2937;
    }

    h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin: 1.5rem 0 0.75rem;
      color: #374151;
    }

    h4 {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 1.25rem 0 0.5rem;
      color: #4b5563;
    }

    /* 段落和文本 */
    p {
      margin: 1rem 0;
      color: #374151;
    }

    strong {
      font-weight: 600;
      color: #111827;
    }

    em {
      font-style: italic;
    }

    /* 代码块 */
    code {
      background-color: #f3f4f6;
      padding: 0.125rem 0.375rem;
      border-radius: 0.25rem;
      font-family: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
      font-size: 0.875em;
      color: #dc2626;
    }

    pre {
      background-color: #1f2937;
      color: #f9fafb;
      padding: 1rem;
      border-radius: 0.5rem;
      overflow-x: auto;
      margin: 1rem 0;
    }

    pre code {
      background: none;
      color: inherit;
      padding: 0;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    /* 列表 */
    ul, ol {
      margin: 1rem 0;
      padding-left: 2rem;
      color: #374151;
    }

    li {
      margin: 0.5rem 0;
    }

    /* 表格 */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1.5rem 0;
      overflow: hidden;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    th {
      background-color: #f3f4f6;
      font-weight: 600;
      text-align: left;
      padding: 0.75rem 1rem;
      border-bottom: 2px solid #e5e7eb;
      color: #111827;
    }

    td {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #e5e7eb;
      color: #374151;
    }

    tr:last-child td {
      border-bottom: none;
    }

    tr:hover {
      background-color: #f9fafb;
    }

    /* 引用 */
    blockquote {
      border-left: 4px solid #3b82f6;
      padding-left: 1rem;
      margin: 1.5rem 0;
      color: #4b5563;
      font-style: italic;
      background-color: #eff6ff;
      padding: 1rem;
      border-radius: 0 0.25rem 0.25rem 0;
    }

    /* 链接 */
    a {
      color: #3b82f6;
      text-decoration: none;
      border-bottom: 1px solid transparent;
      transition: border-color 0.2s;
    }

    a:hover {
      border-bottom-color: #3b82f6;
    }

    /* 分割线 */
    hr {
      border: none;
      border-top: 2px solid #e5e7eb;
      margin: 2rem 0;
    }

    /* 打印样式 */
    @media print {
      body {
        max-width: 100%;
        padding: 1rem;
      }

      h1, h2, h3, h4, h5, h6 {
        page-break-after: avoid;
      }

      pre, blockquote, table {
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  ${content}
</body>
</html>`;
}
