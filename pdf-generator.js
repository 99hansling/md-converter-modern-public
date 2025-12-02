const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

/**
 * Modern MD Converter - PDF Generator
 * 简洁的白底黑字风格，支持各种markdown元素
 */
class PDFGenerator {
    constructor() {
        this.outputDir = path.join(__dirname, 'public', 'downloads');

        // 确保输出目录存在
        if (!fs.existsSync(this.outputDir)) {
            fs.mkdirSync(this.outputDir, { recursive: true });
        }
    }

    /**
     * 生成简洁的PDF样式 - 白底黑字
     */
    generatePDFStyles() {
        return `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;600&family=Source+Code+Pro:wght@400;500&display=swap');

                * {
                    box-sizing: border-box;
                    margin: 0;
                    padding: 0;
                }

                body {
                    font-family: 'Noto Serif SC', 'Noto Sans SC', serif;
                    background: #ffffff;
                    color: #1a1a1a;
                    line-height: 1.8;
                    font-size: 14px;
                    padding: 0;
                    margin: 0;
                }

                .content-page {
                    padding: 40px 50px;
                    background: #ffffff;
                    min-height: 100vh;
                }

                /* 标题样式 */
                h1 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #000000;
                    font-size: 32px;
                    font-weight: 700;
                    margin: 40px 0 24px 0;
                    padding-bottom: 12px;
                    border-bottom: 2px solid #333333;
                    page-break-after: avoid;
                    line-height: 1.3;
                }

                h1:first-child {
                    margin-top: 0;
                }

                h2 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #000000;
                    font-size: 24px;
                    font-weight: 600;
                    margin: 32px 0 16px 0;
                    padding-left: 12px;
                    border-left: 4px solid #333333;
                    page-break-after: avoid;
                    line-height: 1.4;
                }

                h3 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #1a1a1a;
                    font-size: 18px;
                    font-weight: 600;
                    margin: 24px 0 12px 0;
                    line-height: 1.4;
                }

                h4 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #333333;
                    font-size: 16px;
                    font-weight: 600;
                    margin: 20px 0 10px 0;
                    line-height: 1.4;
                }

                h5 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #333333;
                    font-size: 14px;
                    font-weight: 600;
                    margin: 16px 0 8px 0;
                }

                h6 {
                    font-family: 'Noto Sans SC', sans-serif;
                    color: #555555;
                    font-size: 14px;
                    font-weight: 600;
                    margin: 16px 0 8px 0;
                }

                /* 段落和文本 */
                p {
                    margin-bottom: 16px;
                    text-align: justify;
                    line-height: 1.8;
                    color: #1a1a1a;
                }

                /* 强调和斜体 */
                strong {
                    color: #000000;
                    font-weight: 700;
                }

                em {
                    font-style: italic;
                    color: #333333;
                }

                /* 链接 */
                a {
                    color: #0066cc;
                    text-decoration: underline;
                }

                /* 列表 */
                ul, ol {
                    margin: 16px 0;
                    padding-left: 32px;
                }

                li {
                    margin-bottom: 8px;
                    line-height: 1.8;
                    color: #1a1a1a;
                }

                li > ul, li > ol {
                    margin-top: 8px;
                    margin-bottom: 8px;
                }

                /* 任务列表 */
                .task-list-item {
                    list-style-type: none;
                    margin-left: -32px;
                    padding-left: 32px;
                }

                .task-list-item input[type="checkbox"] {
                    margin-right: 8px;
                }

                /* 引用块 */
                blockquote {
                    margin: 20px 0;
                    padding: 12px 20px;
                    border-left: 4px solid #666666;
                    background-color: #f5f5f5;
                    color: #333333;
                    page-break-inside: avoid;
                }

                blockquote p {
                    margin-bottom: 8px;
                }

                blockquote p:last-child {
                    margin-bottom: 0;
                }

                /* 代码 */
                code {
                    font-family: 'Source Code Pro', 'Courier New', monospace;
                    background: #f5f5f5;
                    padding: 2px 6px;
                    border-radius: 3px;
                    font-size: 13px;
                    color: #000000;
                    border: 1px solid #e0e0e0;
                }

                pre {
                    background: #f8f8f8;
                    border: 1px solid #e0e0e0;
                    border-radius: 4px;
                    padding: 16px;
                    margin: 20px 0;
                    overflow-x: auto;
                    page-break-inside: avoid;
                }

                pre code {
                    background: none;
                    padding: 0;
                    border: none;
                    font-size: 12px;
                    line-height: 1.6;
                    display: block;
                    white-space: pre;
                }

                /* 表格 */
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                    page-break-inside: avoid;
                    background: #ffffff;
                }

                thead {
                    background-color: #f0f0f0;
                }

                th {
                    font-family: 'Noto Sans SC', sans-serif;
                    font-weight: 600;
                    text-align: left;
                    padding: 12px;
                    border: 1px solid #d0d0d0;
                    color: #000000;
                }

                td {
                    padding: 10px 12px;
                    border: 1px solid #d0d0d0;
                    color: #1a1a1a;
                    line-height: 1.6;
                }

                tr:nth-child(even) {
                    background-color: #fafafa;
                }

                /* 水平线 */
                hr {
                    border: none;
                    border-top: 1px solid #d0d0d0;
                    margin: 32px 0;
                }

                /* 图片 */
                img {
                    max-width: 100%;
                    height: auto;
                    display: block;
                    margin: 20px auto;
                    page-break-inside: avoid;
                }

                /* 删除线 */
                del {
                    text-decoration: line-through;
                    color: #666666;
                }

                /* Mermaid图表容器 */
                .mermaid {
                    margin: 24px 0;
                    padding: 20px;
                    background: #ffffff;
                    border: 1px solid #e0e0e0;
                    border-radius: 4px;
                    page-break-inside: avoid;
                    text-align: center;
                }

                /* 分页控制 */
                @media print {
                    body {
                        background: white;
                    }

                    h1, h2, h3, h4, h5, h6 {
                        page-break-after: avoid;
                    }

                    pre, blockquote, table, img, .mermaid {
                        page-break-inside: avoid;
                    }

                    a {
                        color: #000000;
                        text-decoration: none;
                    }

                    a[href]:after {
                        content: " (" attr(href) ")";
                        font-size: 90%;
                        color: #666666;
                    }
                }
            </style>
        `;
    }

    /**
     * 将Markdown转换为HTML格式
     */
    convertMarkdownToHTML(markdown) {
        const lines = markdown.split('\n');
        const processedLines = [];
        let inList = false;
        let inOrderedList = false;
        let listItems = [];
        let inCodeBlock = false;
        let codeBlockType = '';
        let codeBlockContent = [];
        let inBlockquote = false;
        let blockquoteContent = [];
        let inTable = false;
        let tableLines = [];

        for (let i = 0; i < lines.length; i++) {
            let line = lines[i];
            let trimmedLine = line.trim();

            // 处理代码块
            if (trimmedLine.startsWith('```')) {
                if (!inCodeBlock) {
                    // 结束其他块
                    if (inList && listItems.length > 0) {
                        processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
                        listItems = [];
                        inList = false;
                        inOrderedList = false;
                    }
                    if (inBlockquote && blockquoteContent.length > 0) {
                        processedLines.push('<blockquote>' + blockquoteContent.join('\n') + '</blockquote>');
                        blockquoteContent = [];
                        inBlockquote = false;
                    }

                    // 开始代码块
                    inCodeBlock = true;
                    codeBlockType = trimmedLine.substring(3).trim();
                    codeBlockContent = [];
                    continue;
                } else {
                    // 结束代码块
                    inCodeBlock = false;
                    if (codeBlockType === 'mermaid') {
                        processedLines.push(`<div class="mermaid">${codeBlockContent.join('\n')}</div>`);
                    } else {
                        const langClass = codeBlockType ? ` class="language-${codeBlockType}"` : '';
                        processedLines.push(`<pre><code${langClass}>${this.escapeHtml(codeBlockContent.join('\n'))}</code></pre>`);
                    }
                    codeBlockContent = [];
                    codeBlockType = '';
                    continue;
                }
            }

            // 如果在代码块中，收集内容
            if (inCodeBlock) {
                codeBlockContent.push(line);
                continue;
            }

            // 处理表格
            if (trimmedLine.includes('|') && (trimmedLine.startsWith('|') || trimmedLine.match(/\|.*\|/))) {
                if (!inTable) {
                    inTable = true;
                    tableLines = [];
                }
                tableLines.push(trimmedLine);
                continue;
            } else if (inTable) {
                // 表格结束
                processedLines.push(this.parseTable(tableLines));
                tableLines = [];
                inTable = false;
            }

            // 跳过空行，但先结束之前的块
            if (!trimmedLine) {
                if (inList && listItems.length > 0) {
                    processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
                    listItems = [];
                    inList = false;
                    inOrderedList = false;
                }
                if (inBlockquote && blockquoteContent.length > 0) {
                    processedLines.push('<blockquote>' + blockquoteContent.join('\n') + '</blockquote>');
                    blockquoteContent = [];
                    inBlockquote = false;
                }
                processedLines.push('');
                continue;
            }

            // 处理引用块
            if (trimmedLine.startsWith('>')) {
                if (!inBlockquote) {
                    if (inList && listItems.length > 0) {
                        processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
                        listItems = [];
                        inList = false;
                        inOrderedList = false;
                    }
                    inBlockquote = true;
                    blockquoteContent = [];
                }
                const quoteText = trimmedLine.substring(1).trim();
                blockquoteContent.push(`<p>${this.parseInlineMarkdown(quoteText)}</p>`);
                continue;
            } else if (inBlockquote) {
                processedLines.push('<blockquote>' + blockquoteContent.join('\n') + '</blockquote>');
                blockquoteContent = [];
                inBlockquote = false;
            }

            // 处理标题
            if (trimmedLine.match(/^#{1,6}\s/)) {
                if (inList && listItems.length > 0) {
                    processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
                    listItems = [];
                    inList = false;
                    inOrderedList = false;
                }

                const level = trimmedLine.match(/^#+/)[0].length;
                const text = trimmedLine.substring(level).trim();
                processedLines.push(`<h${level}>${this.parseInlineMarkdown(text)}</h${level}>`);
                continue;
            }

            // 处理水平线
            if (trimmedLine.match(/^(-{3,}|\*{3,}|_{3,})$/)) {
                processedLines.push('<hr>');
                continue;
            }

            // 处理无序列表
            if (trimmedLine.match(/^[-*+]\s/)) {
                if (!inList || inOrderedList) {
                    if (inList && listItems.length > 0) {
                        processedLines.push('<ol>' + listItems.join('') + '</ol>');
                        listItems = [];
                    }
                    inList = true;
                    inOrderedList = false;
                }
                const text = trimmedLine.substring(1).trim();

                // 检查是否是任务列表
                const taskMatch = text.match(/^\[([ x])\]\s(.+)$/);
                if (taskMatch) {
                    const checked = taskMatch[1] === 'x' ? ' checked' : '';
                    const taskText = taskMatch[2];
                    listItems.push(`<li class="task-list-item"><input type="checkbox" disabled${checked}> ${this.parseInlineMarkdown(taskText)}</li>`);
                } else {
                    listItems.push(`<li>${this.parseInlineMarkdown(text)}</li>`);
                }
                continue;
            }

            // 处理有序列表
            if (trimmedLine.match(/^\d+\.\s/)) {
                if (!inList || !inOrderedList) {
                    if (inList && listItems.length > 0) {
                        processedLines.push('<ul>' + listItems.join('') + '</ul>');
                        listItems = [];
                    }
                    inList = true;
                    inOrderedList = true;
                }
                const text = trimmedLine.replace(/^\d+\.\s/, '');
                listItems.push(`<li>${this.parseInlineMarkdown(text)}</li>`);
                continue;
            }

            // 如果在列表中但当前行不是列表项，结束列表
            if (inList) {
                processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
                listItems = [];
                inList = false;
                inOrderedList = false;
            }

            // 处理普通段落
            processedLines.push(`<p>${this.parseInlineMarkdown(trimmedLine)}</p>`);
        }

        // 处理未闭合的块
        if (inList && listItems.length > 0) {
            processedLines.push(inOrderedList ? '<ol>' + listItems.join('') + '</ol>' : '<ul>' + listItems.join('') + '</ul>');
        }
        if (inBlockquote && blockquoteContent.length > 0) {
            processedLines.push('<blockquote>' + blockquoteContent.join('\n') + '</blockquote>');
        }
        if (inTable && tableLines.length > 0) {
            processedLines.push(this.parseTable(tableLines));
        }

        return processedLines.join('\n');
    }

    /**
     * 解析行内Markdown语法
     */
    parseInlineMarkdown(text) {
        // 图片 ![alt](url)
        text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">');

        // 链接 [text](url)
        text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

        // 粗体 **text** 或 __text__
        text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        text = text.replace(/__(.+?)__/g, '<strong>$1</strong>');

        // 斜体 *text* 或 _text_
        text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');
        text = text.replace(/_(.+?)_/g, '<em>$1</em>');

        // 删除线 ~~text~~
        text = text.replace(/~~(.+?)~~/g, '<del>$1</del>');

        // 行内代码 `code`
        text = text.replace(/`([^`]+)`/g, '<code>$1</code>');

        return text;
    }

    /**
     * 解析表格
     */
    parseTable(lines) {
        if (lines.length < 2) return '';

        const rows = lines.map(line => {
            return line.split('|')
                .map(cell => cell.trim())
                .filter(cell => cell !== '');
        });

        // 第二行是分隔符，跳过
        const headerRow = rows[0];
        const bodyRows = rows.slice(2);

        let html = '<table>\n<thead>\n<tr>\n';
        headerRow.forEach(cell => {
            html += `<th>${this.parseInlineMarkdown(cell)}</th>\n`;
        });
        html += '</tr>\n</thead>\n<tbody>\n';

        bodyRows.forEach(row => {
            html += '<tr>\n';
            row.forEach(cell => {
                html += `<td>${this.parseInlineMarkdown(cell)}</td>\n`;
            });
            html += '</tr>\n';
        });

        html += '</tbody>\n</table>';
        return html;
    }

    /**
     * HTML转义
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    /**
     * 生成完整的HTML文档
     */
    generateHTMLDocument(markdownContent, title = 'Document') {
        const htmlContent = this.convertMarkdownToHTML(markdownContent);
        const styles = this.generatePDFStyles();

        return `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    ${styles}
    <script type="module">
        import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
        mermaid.initialize({
            startOnLoad: true,
            theme: 'default',
            themeVariables: {
                primaryColor: '#ffffff',
                primaryTextColor: '#000000',
                primaryBorderColor: '#333333',
                lineColor: '#666666',
                secondaryColor: '#f5f5f5',
                tertiaryColor: '#fafafa'
            }
        });
    </script>
</head>
<body>
    <div class="content-page">
        ${htmlContent}
    </div>
</body>
</html>
        `.trim();
    }

    /**
     * 生成PDF文件
     */
    async generatePDF(markdownContent, outputFileName = 'document.pdf', title = 'Document') {
        const browser = await chromium.launch({
            headless: true
        });

        try {
            const page = await browser.newPage();
            const htmlContent = this.generateHTMLDocument(markdownContent, title);

            // 设置页面内容
            await page.setContent(htmlContent, {
                waitUntil: 'networkidle'
            });

            // 等待mermaid图表渲染
            await page.waitForTimeout(2000);

            // 生成PDF
            const outputPath = path.join(this.outputDir, outputFileName);
            await page.pdf({
                path: outputPath,
                format: 'A4',
                margin: {
                    top: '20mm',
                    right: '20mm',
                    bottom: '20mm',
                    left: '20mm'
                },
                printBackground: true,
                preferCSSPageSize: false
            });

            console.log(`PDF generated successfully: ${outputPath}`);
            return outputPath;

        } finally {
            await browser.close();
        }
    }
}

module.exports = PDFGenerator;
