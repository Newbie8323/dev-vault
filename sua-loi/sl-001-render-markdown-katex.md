# [SL-001] Lỗi Render Markdown & Công Thức KaTeX Trên Giao Diện Web

- **Chủ đề:** Kỹ thuật & Giao diện
- **Ngày ghi:** 2026-11-23
- **Môi trường:** Vanilla JS, Marked.js, KaTeX, Windows Local Browser
- **Mức độ ảnh hưởng:** High (Ảnh hưởng trực tiếp khả năng đọc tài liệu)
- **Tags:** #ui #markdown-render #katex #cors #sl-001

---

### 1. Hiện tượng & Triệu chứng

Hai lỗi hiển thị xuất hiện liên tiếp trên giao diện `index.html`:

1. **Lỗi 1 (Ký tự thoát `\n` lộ diện):**
   Nội dung bài viết hiển thị dồn cục, các ký tự `\n\n` và `\n` in nguyên văn lên màn hình thay vì xuống dòng. Thẻ tiêu đề Markdown (`###`) không được phân tách block.
2. **Lỗi 2 (Công thức toán không render KaTeX):**
   Các công thức toán như `$$\text{Max CPC} = ...$$` hoặc `$\text{Max CPC}$` in ra dạng mã thô KaTeX, không biến thành ký hiệu toán học trực quan.

---

### 2. Nguyên nhân gốc rễ

1. **Cơ chế truyền dữ liệu & String escaping:**
   - Khi chạy qua giao thức file (`file:///`), trình duyệt chặn `fetch()` file markdown từ ổ cứng do chính sách CORS.
   - Giải pháp đóng gói nội dung vào file `data.js` dùng `JSON.stringify(rawMarkdown)` đã sinh ra các chuỗi escape `\\n`. Khi gán chuỗi hoặc parse, Marked nhận nhầm ký tự `\` và `n` dưới dạng text thường thay vì ký tự ngắt dòng (`\n`).
2. **Thiếu thư viện xử lý công thức toán học KaTeX:**
   - Parser Markdown (`marked.js`) mặc định chỉ xử lý cú pháp Markdown chuẩn (headings, lists, bold, code block), không có parser toán học.
   - Khi gặp delimiter `$$` hoặc `$`, `marked.js` giữ nguyên text mà không kích hoạt KaTeX auto-render.

---

### 3. Giải pháp khắc phục

#### A. Sửa lỗi ngắt dòng và CORS trong pipeline đóng gói
- Dùng `build-data.js` quét toàn bộ thư mục markdown và xuất ra `data.js`.
- Trong `index.html`, unescape chuỗi trước khi chuyển qua `marked.parse`:

```javascript
// index.html - Xử lý unescape dòng trước khi parse
const rawContent = (currentArticle.content || '').replace(/\\n/g, '\n');
contentElem.innerHTML = marked.parse(rawContent);
```

#### B. Tích hợp KaTeX CDN & Kích hoạt Auto-render
- Thêm stylesheet và script KaTeX vào `<head>`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js"></script>
```

- Kích hoạt auto-render ngay sau khi chèn HTML:

```javascript
if (window.renderMathInElement) {
    renderMathInElement(contentElem, {
        delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
        ],
        throwOnError: false
    });
}
```

---

### 4. Checklist phòng ngừa & Bài học

- [ ] **Quy chuẩn lưu trữ data:** Khi serialize markdown vào script JS, luôn đảm bảo unescape `\n` đúng cấp trước khi chuyển vào HTML parser.
- [ ] **Quy chuẩn công thức toán:** Bất kỳ chuyên đề nào có chứa công thức tính toán (`$`, `$$`) bắt buộc phải có KaTeX trong trang hiển thị.
- [ ] **Kiểm thử đa môi trường:** Luôn mở test qua local HTTP server (`node server.js` / `start.bat`) thay vì chỉ nhấp đúp mở `file:///` để tránh sai khác về sandbox/CORS.
