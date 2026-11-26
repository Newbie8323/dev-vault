# [SL-002] Xử Lý Các Lỗi Vỡ Giao Diện & Sai Lệch Dữ Liệu Khi Mở Rộng Tính Năng Web

- **Chủ đề:** Kỹ thuật
- **Ngày ghi:** 2026-11-25
- **Môi trường:** Vanilla JS, Tailwind CSS, Node.js Build Script, Local Web Server
- **Mức độ ảnh hưởng:** Medium (Ảnh hưởng thẩm mỹ giao diện và độ chính xác của thanh điều hướng)
> **Tags:** ui, bug-fix, flexbox, text-wrap, regex, parser, build-script

---

### 1. Tổng quan & Triệu chứng

Trong quá trình bổ sung tính năng nhiều tags (multi-tags) và biên soạn bài viết mới, hệ thống xuất hiện liên tiếp 2 lỗi hiển thị thực tế:

1. **Lỗi 1 - Vỡ ngắt từ trên Meta Bar:** Khi một bài viết có nhiều tag dài, chữ hiển thị phân loại bị tách đôi thành 2 dòng (`Kinh` ở trên, `Nghiệm` rớt xuống dưới), mã bài và topic badge bị co kéo mất thẩm mỹ.
2. **Lỗi 2 - Sidebar in đè tên file thô:** Khi tạo bài viết mới bằng định dạng Frontmatter, thanh sidebar không hiển thị được mã bài và tiêu đề chuẩn, mà in nguyên chuỗi tên file in hoa thô kệch (`KN-005-CACH-SU-DUNG-CHAT-AI-HIEU-QUA`).

---

### 2. Phân tích nguyên nhân gốc rễ (Root Cause)

#### Sự cố 1: Lỗi Flex Wrap & Thiếu Whitespace-nowrap trên CSS
- **Container cố định chiều cao:** Thẻ `#previewHeader` bị đặt cứng chiều cao `h-9` (`36px`). Khi danh sách thẻ tag quá dài, các thẻ tràn xuống hàng thứ hai nhưng bị container cắt xén (overflow).
- **Thiếu thuộc tính chống ngắt dòng con:** Các cụm từ phân loại (`Kinh Nghiệm`, `Sửa Lỗi`), dấu phân cách (`•`) và mã bài (`KN-004`) không được gắn class `whitespace-nowrap`. Trình duyệt tự động bẻ chữ (word-break) ở khoảng trắng để nhét vừa chiều rộng container.

#### Sự cố 2: Lệch pha giữa Parser Script và Định dạng Markdown
- **Thiếu đồng nhất định dạng (Format Inconsistency):** 4 bài đầu dùng Markdown Blockquote (`> **Mã:** KN-xxx`), trong khi bài viết mới dùng YAML Frontmatter (`--- id: KN-xxx ---`).
- **Cơ chế Fallback không an toàn:** Trong file `build-data.js`, đoạn regex chỉ tìm mẫu `> **Mã:**`. Khi regex trả về `null`, script tự động fallback lấy `file.replace('.md', '').toUpperCase()`. Hậu quả là toàn bộ slug dài của tên file bị biến thành ID bài viết.

---

### 3. Giải pháp khắc phục triệt để

#### A. Khắc phục vỡ dòng CSS (Giao diện)
Cập nhật class Tailwind cho `#previewHeader` và bọc chống ngắt chữ cho các thành phần cố định:

```html
<!-- Cũ (Lỗi): h-9 cố định, không wrap, chữ bị rớt dòng -->
<div id="previewHeader" class="h-9 px-8 border-b flex items-center justify-between text-xs ...">
  <span id="previewCat">Kinh Nghiệm</span>
  <span id="previewTopic">Google Ads</span>
</div>

<!-- Mới (Đã sửa): min-h-9 py-1 flex-wrap, whitespace-nowrap -->
<div id="previewHeader" class="min-h-9 py-1 px-4 sm:px-8 border-b border-gray-800 flex items-center justify-between gap-2 flex-wrap text-xs ...">
  <div class="flex items-center gap-2 flex-wrap">
    <span id="previewId" class="font-bold text-sky-400 font-mono whitespace-nowrap">KN-004</span>
    <span class="text-gray-600 whitespace-nowrap">•</span>
    <span id="previewCat" class="text-gray-400 whitespace-nowrap">Kinh Nghiệm</span>
    <span id="previewTopic" class="px-2 py-0.5 rounded text-xs whitespace-nowrap ...">Google Ads</span>
    <!-- Danh sách tags cuộn / wrap linh hoạt -->
    <div id="previewTags" class="flex items-center gap-1.5 flex-wrap"></div>
  </div>
</div>
```

#### B. Nâng cấp Regex Parser đa định dạng (Script build)
Trong `build-data.js`, bổ sung regex nhận diện song song cả Frontmatter lẫn Blockquote, đồng thời trích xuất tiêu đề thông minh:

```javascript
// Trích xuất ID hỗ trợ cả Frontmatter lẫn Blockquote
let id = file.replace('.md', '').toUpperCase();
const idMatch = content.match(/^#\s*\[([A-Z0-9-]+)\]/i) || 
                content.match(/>\s*\*\*Mã:\*\*\s*`?([A-Z0-9-]+)`?/i) ||
                content.match(/^id:\s*["']?([A-Z0-9-]+)["']?/im) ||
                content.match(/Mã tài liệu:\*\*\s*`?([A-Z0-9-]+)`?/i) || 
                file.match(/^([a-z0-9-]+)/i);
if (idMatch) id = idMatch[1].toUpperCase();

// Trích xuất Tiêu đề bài viết
let title = file.replace('.md', '');
const titleMatch = content.match(/^title:\s*["']([^"'\n\r]+)["']/m) ||
                   content.match(/^#\s+(?:\[[A-Z0-9-]+\]\s*)?(.+)$/m);
if (titleMatch) title = titleMatch[1].trim();
```

---

### 4. Checklist phòng ngừa (Post-mortem Checklist)

- [ ] **CSS Resiliency:** Mọi thanh điều hướng / thanh meta bar chứa dữ liệu động (tags, badge) luôn dùng `min-h-*` kết hợp `flex-wrap`, không dùng `h-*` cứng.
- [ ] **Chống vỡ chữ:** Các nhãn cố định ngắn (ID, Ngày, Danh mục) luôn có `whitespace-nowrap`.
- [ ] **Quy chuẩn Markdown Parser:** Khi viết script build dữ liệu, luôn kiểm tra regex với cả 2 định dạng file (YAML Frontmatter và Markdown metadata).
- [ ] **Kiểm thử trực quan (Visual Sanity Check):** Sau khi thêm bài viết có tags dài, luôn mở trình duyệt kiểm tra hiển thị thực tế trên cả màn hình desktop lẫn thu nhỏ (responsive).
