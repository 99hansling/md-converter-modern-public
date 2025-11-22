# MD2PDF CLI 工具

命令行 Markdown 转换工具，复用 Web 应用的渲染逻辑，保证输出一致性。

## 安装

```bash
cd cli
npm install
npm link  # 全局安装
```

## 使用方法

### 基本用法

```bash
# 转换 Markdown 为 HTML
md2pdf document.md

# 指定输出文件名
md2pdf document.md -o output.html
```

### 转换为 PDF

生成的 HTML 文件可以直接在浏览器中打开，然后使用浏览器的"打印"功能保存为 PDF：

1. 在浏览器中打开生成的 HTML 文件
2. 按 `Ctrl+P` (Windows) 或 `Cmd+P` (Mac)
3. 选择"另存为 PDF"
4. 保存

或者使用命令行工具：

```bash
# macOS
open output.html  # 然后在浏览器中打印为 PDF

# 或使用 wkhtmltopdf
wkhtmltopdf output.html output.pdf

# 或使用 prince
prince output.html -o output.pdf
```

## 特性

- ✅ 完全复用 Web 应用的渲染逻辑
- ✅ 支持 GitHub Flavored Markdown (GFM)
- ✅ 支持中文字符
- ✅ 支持表格、代码块、任务列表等
- ✅ 与 Web 版本渲染效果一致
- ✅ 生成的 HTML 适合打印为 PDF

## 示例

```bash
# 转换业务文档
md2pdf 清分计划系统方案.md -o 方案说明.html

# 批量转换
for file in *.md; do
  md2pdf "$file"
done
```

## 命令行选项

```
Usage: md2pdf [options] <input>

命令行 Markdown 转 HTML 工具，复用现有渲染逻辑

Arguments:
  input                  Markdown 输入文件路径

Options:
  -V, --version          输出版本号
  -o, --output <path>    输出文件路径（默认：与输入文件同名.html）
  -h, --help             显示帮助信息
```

## 开发

```bash
# 本地测试
npm start test.md

# 调试
node --inspect index.js test.md
```
