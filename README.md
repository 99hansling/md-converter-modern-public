# Modern MD Converter

一款支持中文的现代化 Markdown 编辑器和转换工具,提供实时预览和多格式导出功能。

## 功能特性

- **实时预览**: 左侧编辑,右侧即时预览,所见即所得
- **中文优化**: 完美支持中文字符和排版
- **多格式导出**:
  - 导出为 Markdown (`.md`) 文件
  - 导出为 PDF 文件,保持排版一致性
- **GFM 支持**: 支持 GitHub Flavored Markdown 扩展语法
  - 表格
  - 任务列表
  - 删除线
  - 自动链接
- **智能文件命名**: 自动提取文档标题作为导出文件名
- **示例模板**: 内置业务文档示例,快速上手

## 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **Markdown 渲染**: react-markdown + remark-gfm
- **PDF 生成**: html2pdf.js
- **图标库**: Lucide React
- **样式**: Tailwind CSS

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:5173` 即可开始使用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 使用说明

1. **编辑内容**: 在左侧编辑器中输入或修改 Markdown 内容
2. **实时预览**: 右侧预览区会自动渲染显示效果
3. **导出 PDF**: 点击顶部工具栏的 "Export PDF" 按钮导出 PDF 文件
4. **导出 MD**: 点击 "Export MD" 按钮保存 Markdown 源文件
5. **重置内容**: 点击 "Reset" 按钮恢复默认示例内容

## 项目结构

```
md-converter-modern/
├── components/
│   ├── Header.tsx           # 顶部工具栏组件
│   ├── MarkdownEditor.tsx   # Markdown 编辑器组件
│   └── DocumentPreview.tsx  # 文档预览组件
├── App.tsx                  # 主应用组件
├── index.tsx               # 应用入口
├── constants.ts            # 默认 Markdown 模板
├── index.html              # HTML 模板
├── vite.config.ts          # Vite 配置
└── package.json            # 项目依赖
```

## 特色功能

### 智能文件命名

导出文件时会自动提取文档中的第一个 H1 标题作为文件名,支持中文字符,自动处理特殊字符。

### 中文友好的 PDF 导出

PDF 导出针对中文内容进行了优化,确保:
- 中文字符正确显示
- 合理的页面边距
- 高质量的图像渲染
- 智能分页,避免内容截断

### GFM 扩展支持

支持完整的 GitHub Flavored Markdown 语法,包括:

**表格**:
```markdown
| 列1 | 列2 |
|-----|-----|
| A   | B   |
```

**任务列表**:
```markdown
- [x] 已完成任务
- [ ] 待办任务
```

**删除线**:
```markdown
~~删除的文本~~
```

## 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari

## License

MIT

## 贡献

欢迎提交 Issue 和 Pull Request!