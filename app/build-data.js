/**
 * BUILD SCRIPT: Tự động quét toàn bộ file Markdown (.md) và sinh ra data.js chuẩn xác
 * Chạy: node build-data.js
 */
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const FOLDERS = [
  { dir: 'kinh-nghiem', category: 'kinh-nghiem', label: 'Kinh nghiệm' },
  { dir: 'sua-loi', category: 'sua-loi', label: 'Sửa lỗi' },
  { dir: 'hoc-hoi', category: 'hoc-hoi', label: 'Học hỏi' },
  { dir: 'ca-nhan', category: 'ca-nhan', label: 'Cá nhân' }
];

console.log('🔄 Đang quét các chuyên đề và tài liệu...');

const articles = [];
const seenIds = new Map();
const warnings = [];
const errors = [];

FOLDERS.forEach(({ dir, category }) => {
  const fullPath = path.join(ROOT_DIR, dir);
  if (!fs.existsSync(fullPath)) return;

  const files = fs.readdirSync(fullPath);
  files.forEach(file => {
    if (!file.endsWith('.md')) return;

    // Bỏ qua các file TEMPLATE mẫu không chứa nội dung thực tế
    if (file.toLowerCase() === 'template.md') return;

    const filePath = path.join(fullPath, file);
    const content = fs.readFileSync(filePath, 'utf8');

    // Parse thông tin ID
    let id = file.replace('.md', '').toUpperCase();
    const idMatch = content.match(/^#\s*\[([A-Z0-9-]+)\]/im) || 
                    content.match(/^#\s*[^\n\r]*?\[([A-Z0-9-]+)\]/im) ||
                    content.match(/>\s*\*\*Mã:\*\*\s*`?([A-Z0-9-]+)`?/i) ||
                    content.match(/^id:\s*["']?([A-Z0-9-]+)["']?/im) ||
                    content.match(/Mã tài liệu:\*\*\s*`?([A-Z0-9-]+)`?/i) || 
                    file.match(/^([a-z0-9]+-[a-z0-9]+)/i);
    if (idMatch) id = idMatch[1].toUpperCase();

    // Tiêu đề
    let title = file.replace('.md', '');
    const titleMatch = content.match(/^title:\s*["']([^"'\n\r]+)["']/m) ||
                       content.match(/^#\s+(?:[^\n\r]*?\[[A-Z0-9-]+\]:?\s*)?(.+)$/m);
    if (titleMatch) title = titleMatch[1].replace(/^[^\w\s\u00C0-\u1EF9]+/, '').trim();

    // Chủ đề (Topic)
    let topic = 'Chung';
    const topicMatch = content.match(/Chủ đề:\*\*\s*(.+)$/m) ||
                       content.match(/^topic:\s*["']?([^"'\n\r]+)["']?/m);
    if (topicMatch) {
      topic = topicMatch[1].trim().replace(/^`|`$/g, '');
    } else {
      // Gán fallback topic mặc định theo chuyên đề nếu chưa khai báo
      if (id.startsWith('CD-')) topic = 'Google Ads';
      else if (category === 'sua-loi') topic = 'Kỹ thuật';
      else if (category === 'hoc-hoi') topic = 'AI';
    }

    // Ngày tạo / cập nhật
    let date = '2026-11-23';
    const dateMatch = content.match(/Ngày ghi:\*\*\s*([0-9-]+)/i) || content.match(/Ngày tìm hiểu:\*\*\s*([0-9-]+)/i);
    if (dateMatch) {
      date = dateMatch[1].trim();
    } else {
      warnings.push(`[${dir}/${file}] Thiếu "Ngày ghi" hoặc "Ngày tìm hiểu", đang dùng mặc định (${date}).`);
    }

    // Tags
    let tags = [];
    const tagsMatch = content.match(/Tags:\*\*\s*(.+)$/m) || 
                      content.match(/^tags:\s*\[?(.*?)\]?$/im);
    if (tagsMatch && tagsMatch[1]) {
      // Tách theo dấu phẩy hoặc khoảng trắng (hỗ trợ cả dạng #tag1 #tag2 lẫn tag1, tag2)
      const rawTags = tagsMatch[1].split(/[,#\s]+/);
      tags = rawTags
        .map(t => t.trim().toLowerCase().replace(/^[`'"]+|[`'"]+$/g, ''))
        .filter(t => t.length > 0 && !['tags', 'tag', dir, category].includes(t));
    }
    if (tags.length === 0) {
      tags = [category];
      warnings.push(`[${dir}/${file}] Không tìm thấy tags hợp lệ, đang gán mặc định [${category}].`);
    }

    // Tóm tắt ngắn
    let summary = '';
    const summaryMatch = content.match(/>\s+\*\*Đối tượng & Ngữ cảnh:\*\*\s*(.+)/i) || 
                         content.match(/###\s+1\.\s+Bối cảnh[^\n]*\n+([\s\S]*?)(?=\n###|\n---|$)/i) ||
                         content.match(/###\s+1\.\s+Nó là gì[^\n]*\n+([\s\S]*?)(?=\n###|\n---|$)/i);
    if (summaryMatch) {
      summary = summaryMatch[1].replace(/\n/g, ' ').replace(/\*/g, '').trim().slice(0, 200) + '...';
    } else {
      summary = title;
    }

    if (seenIds.has(id)) {
      errors.push(`Trùng mã ID "${id}" giữa "${seenIds.get(id)}" và "${dir}/${file}".`);
    } else {
      seenIds.set(id, `${dir}/${file}`);
    }

    articles.push({
      id,
      category,
      topic,
      title,
      date,
      tags: Array.from(new Set(tags)).filter(Boolean),
      summary,
      path: `${dir}/${file}`,
      content: content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n*/, '')
    });
  });
});

if (warnings.length > 0) {
  console.warn(`⚠️ Cảnh báo metadata (${warnings.length}):`);
  warnings.forEach(w => console.warn(`  - ${w}`));
}

if (errors.length > 0) {
  console.error(`❌ Lỗi toàn vẹn dữ liệu (${errors.length}):`);
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}

// Sắp xếp ưu tiên: KN (Kinh nghiệm) -> SL (Sửa lỗi) -> HH (Học hỏi) theo AGENTS.md
const getPrefixWeight = (id) => {
  if (id.startsWith('KN-') || id.startsWith('CD-')) return 1;
  if (id.startsWith('SL-')) return 2;
  if (id.startsWith('HH-')) return 3;
  return 4;
};

articles.sort((a, b) => {
  const wA = getPrefixWeight(a.id);
  const wB = getPrefixWeight(b.id);
  if (wA !== wB) return wA - wB;
  return a.id.localeCompare(b.id);
});

// Trích xuất headings, backlinks [[ID]] và bài viết liên quan (Knowledge Graph tĩnh)
const backlinkMap = new Map();
articles.forEach(a => backlinkMap.set(a.id, []));

articles.forEach(a => {
  const cleanMd = (a.content || '').replace(/```[\s\S]*?```/g, '');
  const headings = [];
  for (const line of cleanMd.split(/\r?\n/)) {
    const m = line.match(/^(#{1,3})\s+(.+)$/);
    if (m) headings.push({ level: m[1].length, text: m[2].trim() });
  }
  a.headings = headings;

  const refs = new Set();
  const refRegex = /\[\[([A-Za-z0-9_-]+)\]\]/g;
  let match;
  while ((match = refRegex.exec(cleanMd)) !== null) {
    const targetId = match[1].toUpperCase();
    if (targetId !== a.id && backlinkMap.has(targetId)) {
      refs.add(targetId);
    }
  }
  refs.forEach(targetId => {
    backlinkMap.get(targetId).push({ id: a.id, title: a.title });
  });
});

articles.forEach(a => {
  a.backlinks = backlinkMap.get(a.id) || [];
  const tagSet = new Set(a.tags || []);
  a.related = articles
    .filter(other => other.id !== a.id)
    .map(other => {
      const sharedTags = (other.tags || []).filter(t => tagSet.has(t)).length;
      const sameTopic = a.topic && other.topic === a.topic ? 1 : 0;
      const score = sharedTags * 2 + sameTopic;
      return { id: other.id, title: other.title, category: other.category, score };
    })
    .filter(x => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, 3)
    .map(({ id, title, category }) => ({ id, title, category }));
});

const articlesDir = path.join(__dirname, 'articles');
if (!fs.existsSync(articlesDir)) {
  fs.mkdirSync(articlesDir, { recursive: true });
}

const indexArticles = articles.map(({ content, ...meta }) => {
  fs.writeFileSync(
    path.join(articlesDir, `${meta.id}.json`),
    JSON.stringify({ id: meta.id, content }),
    'utf8'
  );
  return meta;
});

const outputContent = `/**
 * CƠ SỞ DỮ LIỆU GHI CHÉP (Tự động sinh bởi build-data.js)
 * Chỉ chứa metadata để tải nhanh; nội dung chi tiết nằm ở app/articles/<ID>.json
 * Cập nhật lúc: ${new Date().toISOString()}
 */
window.ARTICLES_DATABASE = ${JSON.stringify(indexArticles, null, 2)};
`;

fs.writeFileSync(path.join(__dirname, 'data.js'), outputContent, 'utf8');
console.log(`✅ Đã đồng bộ thành công ${indexArticles.length} bài viết vào data.js và app/articles/!`);
