const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const PDFGenerator = require('./pdf-generator');

const app = express();
const PORT = process.env.PORT || 3001;

// 确保必要的目录存在
const uploadDir = path.join(__dirname, 'uploads');
const publicDir = path.join(__dirname, 'public');
const downloadsDir = path.join(publicDir, 'downloads');

[uploadDir, publicDir, downloadsDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// 配置 multer 用于文件上传
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'text/markdown' ||
            file.originalname.endsWith('.md') ||
            file.mimetype === 'text/plain') {
            cb(null, true);
        } else {
            cb(new Error('Only markdown files are allowed'));
        }
    }
});

// 中间件
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/downloads', express.static(downloadsDir));
app.use('/uploads', express.static(uploadDir));

// CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

/**
 * API: 生成 PDF
 * POST /api/generate-pdf
 * Body: { markdown: string, title?: string, images?: {[key: string]: string} }
 */
app.post('/api/generate-pdf', async (req, res) => {
    try {
        const { markdown, title, images } = req.body;

        if (!markdown) {
            return res.status(400).json({ error: 'Markdown content is required' });
        }

        // 处理图片路径：将相对路径图片转换为base64
        let processedMarkdown = markdown;
        if (images && Object.keys(images).length > 0) {
            for (const [relativePath, base64Data] of Object.entries(images)) {
                // 替换markdown中的相对路径为base64
                const imagePattern = new RegExp(`!\\[([^\\]]*)\\]\\(${relativePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g');
                processedMarkdown = processedMarkdown.replace(imagePattern, `![$1](${base64Data})`);
            }
        }

        const generator = new PDFGenerator();
        const fileName = `${title || 'document'}_${Date.now()}.pdf`;
        const outputPath = await generator.generatePDF(processedMarkdown, fileName, title || 'Document');

        res.json({
            success: true,
            downloadUrl: `/downloads/${fileName}`,
            fileName: fileName
        });

    } catch (error) {
        console.error('PDF generation error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate PDF' });
    }
});

/**
 * API: 上传 MD 文件并处理
 * POST /api/upload-md
 * Form data: file (markdown file), images (optional, multiple image files)
 */
app.post('/api/upload-md', upload.fields([
    { name: 'file', maxCount: 1 },
    { name: 'images', maxCount: 50 }
]), async (req, res) => {
    try {
        if (!req.files || !req.files.file || req.files.file.length === 0) {
            return res.status(400).json({ error: 'No markdown file uploaded' });
        }

        const mdFile = req.files.file[0];
        const mdContent = fs.readFileSync(mdFile.path, 'utf-8');

        // 处理上传的图片
        const imageMap = {};
        if (req.files.images) {
            for (const imgFile of req.files.images) {
                // 读取图片并转换为base64
                const imgBuffer = fs.readFileSync(imgFile.path);
                const base64Data = `data:${imgFile.mimetype};base64,${imgBuffer.toString('base64')}`;
                imageMap[imgFile.originalname] = base64Data;
            }
        }

        res.json({
            success: true,
            content: mdContent,
            images: imageMap,
            originalName: mdFile.originalname
        });

        // 清理上传的文件
        fs.unlinkSync(mdFile.path);
        if (req.files.images) {
            req.files.images.forEach(img => fs.unlinkSync(img.path));
        }

    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: error.message || 'Failed to process markdown file' });
    }
});

/**
 * API: 直接从文本生成 PDF（用于在线编辑器）
 * POST /api/text-to-pdf
 * Body: { markdown: string, title?: string }
 */
app.post('/api/text-to-pdf', async (req, res) => {
    try {
        const { markdown, title } = req.body;

        if (!markdown) {
            return res.status(400).json({ error: 'Markdown content is required' });
        }

        const generator = new PDFGenerator();
        const fileName = `${title || 'document'}_${Date.now()}.pdf`;
        const outputPath = await generator.generatePDF(markdown, fileName, title || 'Document');

        res.json({
            success: true,
            downloadUrl: `/downloads/${fileName}`,
            fileName: fileName
        });

    } catch (error) {
        console.error('PDF generation error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate PDF' });
    }
});

/**
 * API: 从文件系统路径生成 PDF（支持相对路径图片）
 * POST /api/generate-pdf-from-path
 * Body: { mdPath: string, title?: string }
 */
app.post('/api/generate-pdf-from-path', async (req, res) => {
    try {
        const { mdPath, title } = req.body;

        if (!mdPath) {
            return res.status(400).json({ error: 'MD file path is required' });
        }

        // 读取 MD 文件
        if (!fs.existsSync(mdPath)) {
            return res.status(404).json({ error: 'MD file not found' });
        }

        const markdown = fs.readFileSync(mdPath, 'utf-8');
        const mdDir = path.dirname(mdPath);

        // 查找所有图片引用
        const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
        let processedMarkdown = markdown;
        let match;
        const imageMap = {};

        while ((match = imageRegex.exec(markdown)) !== null) {
            const imagePath = match[2];

            // 只处理相对路径
            if (!imagePath.startsWith('http') && !imagePath.startsWith('data:') && !imagePath.startsWith('/')) {
                // 构建完整的图片路径
                const fullImagePath = path.join(mdDir, imagePath);

                if (fs.existsSync(fullImagePath)) {
                    // 读取图片并转换为 base64
                    const imgBuffer = fs.readFileSync(fullImagePath);
                    const ext = path.extname(fullImagePath).toLowerCase();
                    let mimeType = 'image/png';

                    if (ext === '.jpg' || ext === '.jpeg') mimeType = 'image/jpeg';
                    else if (ext === '.gif') mimeType = 'image/gif';
                    else if (ext === '.svg') mimeType = 'image/svg+xml';
                    else if (ext === '.webp') mimeType = 'image/webp';

                    const base64Data = `data:${mimeType};base64,${imgBuffer.toString('base64')}`;
                    imageMap[imagePath] = base64Data;

                    // 替换 markdown 中的图片路径
                    const escapedPath = imagePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const pattern = new RegExp(`!\\[([^\\]]*)\\]\\(${escapedPath}\\)`, 'g');
                    processedMarkdown = processedMarkdown.replace(pattern, `![$1](${base64Data})`);
                } else {
                    console.warn(`Image not found: ${fullImagePath}`);
                }
            }
        }

        const generator = new PDFGenerator();
        const docTitle = title || path.basename(mdPath, '.md');
        const fileName = `${docTitle}_${Date.now()}.pdf`;
        await generator.generatePDF(processedMarkdown, fileName, docTitle);

        res.json({
            success: true,
            downloadUrl: `/downloads/${fileName}`,
            fileName: fileName,
            imagesProcessed: Object.keys(imageMap).length
        });

    } catch (error) {
        console.error('PDF generation error:', error);
        res.status(500).json({ error: error.message || 'Failed to generate PDF' });
    }
});

/**
 * API: 健康检查
 */
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 清理旧文件（定期执行）
const cleanupOldFiles = () => {
    const now = Date.now();
    const maxAge = 24 * 60 * 60 * 1000; // 24小时

    [uploadsDir, downloadsDir].forEach(dir => {
        fs.readdir(dir, (err, files) => {
            if (err) return;

            files.forEach(file => {
                const filePath = path.join(dir, file);
                fs.stat(filePath, (err, stats) => {
                    if (err) return;

                    if (now - stats.mtimeMs > maxAge) {
                        fs.unlink(filePath, err => {
                            if (!err) {
                                console.log(`Cleaned up old file: ${file}`);
                            }
                        });
                    }
                });
            });
        });
    });
};

// 每小时清理一次旧文件
setInterval(cleanupOldFiles, 60 * 60 * 1000);

// 启动服务器
app.listen(PORT, () => {
    console.log(`MD Converter Server running on port ${PORT}`);
    console.log(`API endpoints:`);
    console.log(`  POST /api/generate-pdf - Generate PDF from markdown text`);
    console.log(`  POST /api/upload-md - Upload markdown file with images`);
    console.log(`  POST /api/text-to-pdf - Generate PDF from editor content`);
    console.log(`  POST /api/generate-pdf-from-path - Generate PDF from file system path (auto-loads images)`);
    console.log(`  GET  /api/health - Health check`);
});

module.exports = app;
