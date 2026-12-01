# DevVault - Cẩm Nang Làm Việc & Kho Tri Thức Thực Chiến

**DevVault** là kho lưu trữ kiến thức cá nhân kết hợp **Web Reader** tĩnh (static site) giúp tra cứu nhanh các bài viết về Google Ads, AI, và ghi chép xử lý lỗi kỹ thuật.

- **Xem online:** [newbie8323.github.io/DevVault](https://newbie8323.github.io/DevVault/)

## Tính Năng Chính
- **Giao diện đọc Markdown hiện đại:** Hỗ trợ Dark mode, hiển thị công thức toán học (KaTeX) và highlight code.
- **Tìm kiếm & Lọc nhanh:** Lọc bài viết theo phân loại (`Kinh nghiệm`, `Sửa lỗi`, `Học hỏi`), chủ đề và tags.
- **Không cần Backend:** Toàn bộ bài viết Markdown được build tĩnh vào `app/data.js` qua script `build-data.js`, dễ dàng host miễn phí trên GitHub Pages.

## Cấu Trúc Thư Mục
- `app/` — Giao diện Web Reader (`index.html`, `app.js`, `styles.css`, `data.js`).
- `kinh-nghiem/` — Các bài viết kinh nghiệm thực chiến (Google Ads, AI...).
- `sua-loi/` — Ghi chép nguyên nhân và cách khắc phục các lỗi kỹ thuật.
- `hoc-hoi/` — Tài liệu tổng hợp kiến thức nền tảng.
- `docs/standards/` — Quy chuẩn viết bài, template và hệ thống tags.

