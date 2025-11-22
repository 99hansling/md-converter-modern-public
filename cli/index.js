#!/usr/bin/env node

import { program } from 'commander';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { resolve, basename, extname } from 'path';
import chalk from 'chalk';
import { renderMarkdownToHTML } from './renderer.js';

program
  .name('md2pdf')
  .description('命令行 Markdown 转 HTML 工具，复用现有渲染逻辑')
  .version('1.0.0');

program
  .argument('<input>', 'Markdown 输入文件路径')
  .option('-o, --output <path>', '输出文件路径（默认：与输入文件同名.html）')
  .action(async (input, options) => {
    try {
      // 检查输入文件
      const inputPath = resolve(input);
      if (!existsSync(inputPath)) {
        console.error(chalk.red(`✗ 文件不存在: ${input}`));
        process.exit(1);
      }

      // 读取 Markdown 内容
      console.log(chalk.blue(`📖 读取文件: ${input}`));
      const markdown = readFileSync(inputPath, 'utf-8');

      // 确定输出路径
      let outputPath;
      if (options.output) {
        outputPath = resolve(options.output);
      } else {
        const inputBasename = basename(input, extname(input));
        outputPath = resolve(inputBasename + '.html');
      }

      // 转换为 HTML
      console.log(chalk.blue('🔄 渲染 Markdown...'));
      const html = await renderMarkdownToHTML(markdown);

      // 写入文件
      writeFileSync(outputPath, html, 'utf-8');
      console.log(chalk.green(`✓ HTML 已生成: ${outputPath}`));
      console.log(chalk.gray(`\n提示: 在浏览器中打开 ${outputPath}，然后使用"打印"功能保存为 PDF`));
    } catch (error) {
      console.error(chalk.red(`✗ 转换失败: ${error.message}`));
      process.exit(1);
    }
  });

program.parse();
