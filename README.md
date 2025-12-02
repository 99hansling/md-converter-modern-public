# MD to PDF 转换器 / MD to PDF Converter Modern

现代化、专业的 Markdown 转 PDF 工具，采用简洁的白底黑字风格，完美支持中文。

A modern, professional Markdown to PDF converter with clean white-on-black styling and full Chinese language support.

## 功能特性 / Features

- ✅ 简洁的白底黑字 PDF 样式 / Clean white background, black text PDF styling
- ✅ 完整的 Markdown 语法支持 / Complete Markdown syntax support
- ✅ 相对路径图片处理 / Relative path image handling
- ✅ 实时预览 / Real-time preview
- ✅ 一键导出 PDF / One-click PDF export
- ✅ 拖放文件上传 / Drag-and-drop file upload
- ✅ 完美中文字体支持 / Full Chinese font support
- ✅ GFM 扩展语法 / GFM (GitHub Flavored Markdown) support

## 技术栈 / Tech Stack

### 前端 / Frontend
- React 19 + TypeScript
- Vite 6
- react-markdown + remark-gfm
- Tailwind CSS
- Lucide React icons

### 后端 / Backend
- Node.js + Express
- Playwright (Chromium 用于 PDF 生成 / for PDF generation)
- Multer (文件上传处理 / File upload handling)

## 安装 / Installation

```bash
# 安装前端依赖 / Install frontend dependencies
npm install

# 安装后端依赖（如果使用后端 API）/ Install backend dependencies (if using backend API)
npm install express multer playwright

# 安装 Playwright Chromium 浏览器 / Install Playwright Chromium browser
npx playwright install chromium
```

## 使用方法 / Usage

### 启动服务 / Start Services

```bash
# 快速启动：同时运行前后端 / Quick start: Run both frontend and backend
./start-all.sh
```

服务访问地址 / Services will be available at:
- 前端 / Frontend: http://localhost:5173
- 后端 API / Backend API: http://localhost:3001

### 手动启动 / Manual Start

```bash
# 仅启动前端 / Start frontend only
npm run dev

# 仅启动后端（在另一个终端）/ Start backend only (in another terminal)
node server.js
```

## 如何使用 / How to Use

### 三种转换方式 / Three Ways to Convert

1. **在线编辑 / Online Editing**: 在左侧编辑器直接输入或粘贴 Markdown / Type or paste Markdown directly in the left editor
2. **拖放上传 / Drag & Drop**: 将 .md 文件和图片拖到浏览器窗口 / Drag .md files and images to the browser window
3. **文件上传 / Upload**: 点击 "Upload MD" 按钮选择文件 / Click "Upload MD" button to select files

### 导出选项 / Export Options

- **导出 PDF / Export PDF**: 点击 "Export PDF" 生成专业的 PDF 文档 / Click to generate a professional PDF document
- **保存 MD / Save MD**: 点击 "Save MD" 保存 Markdown 源文件 / Click to save the Markdown source file
- **重置 / Reset**: 点击 "Reset" 恢复默认示例内容 / Click to restore the default example content

## API 接口 / API Endpoints

| 接口 / Endpoint | 方法 / Method | 说明 / Description |
|----------|--------|-------------|
| `/api/generate-pdf` | POST | 从 Markdown 文本生成 PDF（含 base64 图片）<br/>Generate PDF from markdown text with base64 images |
| `/api/upload-md` | POST | 上传 Markdown 文件和图片<br/>Upload markdown file with image files |
| `/api/text-to-pdf` | POST | 将编辑器内容转为 PDF<br/>Convert editor content to PDF |
| `/api/generate-pdf-from-path` | POST | 从文件系统路径生成 PDF（自动加载图片）<br/>Generate PDF from file system path (auto-loads images) |
| `/api/health` | GET | 健康检查 / Health check |

## 项目结构 / Project Structure

```
md-converter-modern/
├── components/
│   ├── Header.tsx           # 顶部工具栏组件 / Top toolbar component
│   ├── MarkdownEditor.tsx   # Markdown 编辑器组件 / Markdown editor component
│   └── DocumentPreview.tsx  # 文档预览组件 / Document preview component
├── App.tsx                  # 主应用组件 / Main application component
├── server.js                # Express 后端服务器 / Express backend server
├── pdf-generator.js         # PDF 生成核心 / PDF generation core
├── start-all.sh            # 启动脚本 / Startup script
└── package.json            # 项目依赖 / Project dependencies
```

## 支持的 Markdown 元素 / Supported Markdown Elements

- 标题 / Headings (H1-H6)
- 文本格式 / Text formatting (粗体 bold, 斜体 italic, 删除线 strikethrough)
- 列表 / Lists (有序 ordered, 无序 unordered, 任务列表 task lists)
- 代码块（含语法高亮）/ Code blocks (with syntax highlighting)
- 表格 / Tables
- 引用块 / Blockquotes
- 链接和图片 / Links and images
- 分隔线 / Horizontal rules

## PDF 样式 / PDF Styling

生成的 PDF 特点 / Generated PDFs feature:
- 白色背景 / White background (#ffffff)
- 黑色文字 / Black text (#1a1a1a)
- 专业中文字体 / Professional Chinese fonts (Noto Sans SC / Noto Serif SC)
- A4 页面尺寸 / A4 page size
- 最佳阅读边距 / Optimal reading margins

## 图片支持 / Image Support

支持以下图片格式 / Supports the following image formats:
- PNG (.png)
- JPEG (.jpg, .jpeg)
- GIF (.gif)
- SVG (.svg)
- WebP (.webp)

图片处理方式 / Images can be:
- 嵌入为 base64 / Embedded as base64
- 从相对路径加载（使用文件系统 API）/ Loaded from relative paths (when using file system API)
- 与 MD 文件一起拖放上传 / Dragged and dropped with the MD file

## 浏览器兼容性 / Browser Compatibility

- Chrome/Edge（推荐 / Recommended）
- Firefox
- Safari

## 开源协议 / License

MIT

## 贡献 / Contributing

欢迎贡献代码！请随时提交 Pull Request。

Contributions are welcome! Please feel free to submit a Pull Request.