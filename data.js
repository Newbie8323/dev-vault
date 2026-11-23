/**
 * CƠ SỞ DỮ LIỆU GHI CHÉP (Tự động sinh bởi build-data.js)
 * Cập nhật lúc: 2026-11-23T09:03:36.224Z
 */
window.ARTICLES_DATABASE = [
  {
    "id": "CD-001-GOOGLE-ADS-TRAVELOKA-TRIP",
    "category": "kinh-nghiem",
    "title": "Google Ads Cho Traveloka & Trip.com",
    "date": "2026-11-23",
    "tags": [
      "kinh-nghiem"
    ],
    "summary": "Google Ads Cho Traveloka & Trip.com",
    "path": "kinh-nghiem/cd-001-google-ads-traveloka-trip.md",
    "content": "# Google Ads Cho Traveloka & Trip.com\n\n> **Mã:** `CD-001`  \n> **Áp dụng:** Traveloka, Trip.com, Agoda, Booking.  \n> **Tình trạng:** Web đối tác, không đo được chuyển đổi về Google Ads.\n\n---\n\n## 1. Nguyên Tắc Cốt Lõi\n\nGoogle Ads không nhận được dữ liệu đặt vé hay đặt phòng. Cột `Lượt chuyển đổi` sẽ luôn bằng 0.\n\nChỉ tập trung vào 2 việc:\n- Kéo đúng người có nhu cầu mua vé hoặc đặt phòng.\n- Giữ giá click (CPC) thấp hơn mức hoa hồng nhận được.\n\n---\n\n## 2. Cách Đặt Giá Thầu & Từ Khóa\n\n### Giá thầu\n- **Dùng:** Maximize Clicks (có đặt trần Max CPC) hoặc CPC thủ công.\n- **Cấm:** Target CPA, Maximize Conversions, Target ROAS. Không có data chuyển đổi, thuật toán sẽ tăng giá thầu vô tội vạ.\n\n### Từ khóa\n- Chỉ dùng từ khóa **cụm từ (`\"...\"`)** và **chính xác (`[...]`)**. Bỏ hoàn toàn Broad match.\n- **Phủ định ngay:** *kinh nghiệm, review, hình ảnh, có nên, ở đâu, lừa đảo, tuyển dụng, tổng đài, số điện thoại*.\n- **Mẫu quảng cáo:** Ghi thẳng giá và hành động để lọc click tò mò.\n  - Ví dụ: *\"Vé máy bay Hà Nội - Đà Nẵng từ 699K\"*, *\"Đặt phòng khách sạn Đà Lạt giảm 30%\"*.\n\n---\n\n## 3. Bảng Cột Cần Xem Trên Google Ads\n\nTạo nhóm cột đặt tên `Traveloka/Trip` gồm:\n1. `Chiến dịch / Nhóm quảng cáo`\n2. `Trạng thái`\n3. `Chi phí` (Cost) - Kiểm soát ngân sách.\n4. `Lượt nhấp` (Clicks) - Số khách bấm vào.\n5. `CPC trung bình` (Avg. CPC) - Giá trung bình 1 click.\n6. `CTR` - Đo độ khớp giữa từ khóa và mẫu tin.\n7. `Search lost IS (budget)` - Mất hiển thị do thiếu tiền.\n8. `Search lost IS (rank)` - Mất hiển thị do thứ hạng/giá thầu thấp.\n\n> Ẩn toàn bộ các cột: `Lượt chuyển đổi`, `Chi phí / chuyển đổi`, `Tỷ lệ chuyển đổi`.\n\n---\n\n## 4. Công Thức Tính Giá Click Tối Đa (Max CPC)\n\n$$\\text{Max CPC} = \\text{Hoa hồng 1 đơn} \\times \\text{Tỷ lệ chốt đơn (CVR)}$$\n\n*Ví dụ:* \n- Hoa hồng 1 vé Traveloka: 50.000đ.\n- Cứ 100 click thì có 2 người mua (CVR = 2%).\n- $\\text{Max CPC} = 50.000 \\times 2\\% = 1.000đ$.\n- Đặt trần giá thầu trên Google Ads không quá **1.000đ/click**. Nếu CPC thực tế vọt lên 1.500đ thì chắc chắn lỗ.\n\n---\n\n## 5. Cột Tùy Chỉnh Nên Tạo\n\n1. **Chi phí / Ngày:**\n   - Công thức: `Chi phí / report_days_count()`\n   - Định dạng: Tiền tệ.\n2. **Cảnh báo giá click cao:**\n   - Công thức: `if(Avg. CPC > 1000, \"GIẢM GIÁ THẦU\", \"OK\")`\n   - Định dạng: Văn bản.\n3. **Tổng mất hiển thị:**\n   - Công thức: `Search lost IS (budget) + Search lost IS (rank)`\n   - Định dạng: Phần trăm.\n\n---\n\n## 6. Việc Cần Làm Mỗi Ngày\n\n1. Mở mục **Cụm từ tìm kiếm** (Search terms): Thấy từ khóa nào không mang lại ý định mua thì bấm phủ định ngay.\n2. Nhìn cột **Cảnh báo giá click cao**: Nhóm nào báo `GIẢM GIÁ THẦU` thì hạ Max CPC xuống.\n3. Đối soát cuối tuần: Lấy tổng tiền hoa hồng trên Traveloka trừ đi tổng tiền chi trên Google Ads để tính lãi/lỗ.\n"
  },
  {
    "id": "CD-002-GOOGLE-ADS-SHOPEE-OCI",
    "category": "kinh-nghiem",
    "title": "Google Ads Cho Shopee Affiliate",
    "date": "2026-11-23",
    "tags": [
      "kinh-nghiem"
    ],
    "summary": "Google Ads Cho Shopee Affiliate",
    "path": "kinh-nghiem/cd-002-google-ads-shopee-oci.md",
    "content": "# Google Ads Cho Shopee Affiliate\n\n> **Mã:** `CD-002`  \n> **Áp dụng:** Tiếp thị liên kết Shopee.  \n> **Tình trạng:** Không sửa được web Shopee, nhưng tải ngược được file đơn hàng vào Google Ads (Offline Conversion Import).\n\n---\n\n## 1. Cách Hoạt Động\n\nKhác với Traveloka, Shopee cho phép lấy báo cáo đơn hàng có mã click (GCLID):\n\n1. Khách bấm quảng cáo $\\rightarrow$ Google Ads tạo mã GCLID và gửi sang link Shopee.\n2. Khách mua hàng $\\rightarrow$ Shopee lưu lại mã GCLID vào đơn.\n3. Bạn xuất file đơn từ Shopee $\\rightarrow$ Tải lên mục *Công cụ > Lượt chuyển đổi > Tệp tải lên* trên Google Ads.\n4. Google Ads nhận diện được từ khóa nào ra đơn và tính chính xác chi phí trên mỗi đơn (CPA).\n\n---\n\n## 2. Cách Đặt Giá Thầu\n\nChia làm 2 giai đoạn:\n\n| Giai đoạn | Điều kiện | Chiến lược thầu | Cách làm |\n| :--- | :--- | :--- | :--- |\n| **1. Khởi động** | Dưới 30 đơn/tháng | **Maximize Clicks** (có trần Max CPC) hoặc CPC thủ công | Kéo lượt click giá rẻ. Định kỳ tải file đơn Shopee lên để nuôi dữ liệu. |\n| **2. Tự động** | Từ 30 đơn/tháng trở lên | **Maximize Conversions** hoặc **Target CPA** | Máy học đã hiểu hành vi khách mua hàng, thuật toán sẽ tự tối ưu để ra nhiều đơn nhất. |\n\n> ⚠️ Không bật Target CPA khi tài khoản chưa đủ 30 đơn. Thuật toán thiếu dữ liệu sẽ cắn tiền lung tung hoặc không tiêu được ngân sách.\n\n---\n\n## 3. Phân Biệt 2 Cột Chuyển Đổi\n\n- **Lượt chuyển đổi (Mặc định):** Đơn được tính về ngày khách bấm vào link. Dùng để xem từ khóa nào hiệu quả và để máy học tối ưu.\n- **Conversions (by conv. time):** Đơn được tính vào ngày khách đặt hàng. Dùng để đối soát số lượng đơn trong ngày với báo cáo Shopee.\n\n---\n\n## 4. Bảng Cột Cần Xem Trên Google Ads\n\nTạo nhóm cột đặt tên `Shopee-OCI` gồm:\n1. `Chiến dịch / Nhóm quảng cáo`\n2. `Trạng thái`\n3. `Lượt chuyển đổi` - Tổng đơn hàng Shopee đã tải lên.\n4. `Chi phí / lượt chuyển đổi` (CPA) - Chi phí cho 1 đơn hàng.\n5. `Tỷ lệ chuyển đổi` (CVR) - Tỷ lệ ra đơn.\n6. `Conversions (by conv. time)` - Đơn theo ngày mua để đối soát.\n7. `Chi phí` - Tổng tiền đã tiêu.\n8. `Lượt nhấp` - Số lượt click.\n9. `CPC trung bình` - Giá trung bình 1 click.\n10. `Search lost IS (budget)` - Mất hiển thị do thiếu tiền. Nếu CPA đang rẻ mà cột này $> 30\\%$, hãy tăng thêm ngân sách.\n11. `Search lost IS (rank)` - Mất hiển thị do thứ hạng.\n\n---\n\n## 5. Cột Tùy Chỉnh Nên Tạo\n\n1. **CPA Đơn Shopee:**\n   - Công thức: `Chi phí / Lượt chuyển đổi` (lọc đúng hành động chuyển đổi Shopee).\n   - Định dạng: Tiền tệ.\n2. **Tỷ lệ chuyển đổi Mobile:**\n   - Công thức: `Lượt chuyển đổi (Mobile) / Lượt nhấp (Mobile)`.\n   - Định dạng: Phần trăm.\n   - Hầu hết khách mua Shopee qua điện thoại, kiểm tra cột này để biết link vào app có mượt không.\n3. **Chi phí / Ngày:**\n   - Công thức: `Chi phí / report_days_count()`.\n   - Định dạng: Tiền tệ.\n4. **Cảnh báo lỗ đơn hàng:**\n   - Công thức: `if(Chi phí / Lượt chuyển đổi > [Hoa_Hồng_Trung_Bình], \"LỖ\", \"LÃI\")`.\n   - Định dạng: Văn bản.\n\n---\n\n## 6. Việc Cần Làm Mỗi Ngày\n\n1. Xuất file đơn từ Shopee và tải lên Google Ads (2-3 ngày một lần hoặc hàng ngày).\n2. Kiểm tra cột CPA: Nếu nhóm nào chi phí/đơn cao hơn hoa hồng nhận được $\\rightarrow$ Hạ Max CPC hoặc phủ định từ khóa không liên quan.\n3. Nếu nhóm nào ra đơn lãi đều và cột *Mất do ngân sách* cao $\\rightarrow$ Tăng thêm ngân sách để lấy thêm đơn.\n"
  },
  {
    "id": "SL-001-RENDER-MARKDOWN-KATEX",
    "category": "sua-loi",
    "title": "[SL-001] Lỗi Render Markdown & Công Thức KaTeX Trên Giao Diện Web",
    "date": "2026-11-23",
    "tags": [
      "ui #markdown-render #katex #cors #sl-001"
    ],
    "summary": "[SL-001] Lỗi Render Markdown & Công Thức KaTeX Trên Giao Diện Web",
    "path": "sua-loi/sl-001-render-markdown-katex.md",
    "content": "# [SL-001] Lỗi Render Markdown & Công Thức KaTeX Trên Giao Diện Web\n\n- **Ngày ghi:** 2026-11-23\n- **Môi trường:** Vanilla JS, Marked.js, KaTeX, Windows Local Browser\n- **Mức độ ảnh hưởng:** High (Ảnh hưởng trực tiếp khả năng đọc tài liệu)\n- **Tags:** #ui #markdown-render #katex #cors #sl-001\n\n---\n\n### 1. Hiện tượng & Triệu chứng\n\nHai lỗi hiển thị xuất hiện liên tiếp trên giao diện `index.html`:\n\n1. **Lỗi 1 (Ký tự thoát `\\n` lộ diện):**\n   Nội dung bài viết hiển thị dồn cục, các ký tự `\\n\\n` và `\\n` in nguyên văn lên màn hình thay vì xuống dòng. Thẻ tiêu đề Markdown (`###`) không được phân tách block.\n2. **Lỗi 2 (Công thức toán không render KaTeX):**\n   Các công thức toán như `$$\\text{Max CPC} = ...$$` hoặc `$\\text{Max CPC}$` in ra dạng mã thô KaTeX, không biến thành ký hiệu toán học trực quan.\n\n---\n\n### 2. Nguyên nhân gốc rễ\n\n1. **Cơ chế truyền dữ liệu & String escaping:**\n   - Khi chạy qua giao thức file (`file:///`), trình duyệt chặn `fetch()` file markdown từ ổ cứng do chính sách CORS.\n   - Giải pháp đóng gói nội dung vào file `data.js` dùng `JSON.stringify(rawMarkdown)` đã sinh ra các chuỗi escape `\\\\n`. Khi gán chuỗi hoặc parse, Marked nhận nhầm ký tự `\\` và `n` dưới dạng text thường thay vì ký tự ngắt dòng (`\\n`).\n2. **Thiếu thư viện xử lý công thức toán học KaTeX:**\n   - Parser Markdown (`marked.js`) mặc định chỉ xử lý cú pháp Markdown chuẩn (headings, lists, bold, code block), không có parser toán học.\n   - Khi gặp delimiter `$$` hoặc `$`, `marked.js` giữ nguyên text mà không kích hoạt KaTeX auto-render.\n\n---\n\n### 3. Giải pháp khắc phục\n\n#### A. Sửa lỗi ngắt dòng và CORS trong pipeline đóng gói\n- Dùng `build-data.js` quét toàn bộ thư mục markdown và xuất ra `data.js`.\n- Trong `index.html`, unescape chuỗi trước khi chuyển qua `marked.parse`:\n\n```javascript\n// index.html - Xử lý unescape dòng trước khi parse\nconst rawContent = (currentArticle.content || '').replace(/\\\\n/g, '\\n');\ncontentElem.innerHTML = marked.parse(rawContent);\n```\n\n#### B. Tích hợp KaTeX CDN & Kích hoạt Auto-render\n- Thêm stylesheet và script KaTeX vào `<head>`:\n\n```html\n<link rel=\"stylesheet\" href=\"https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css\">\n<script src=\"https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js\"></script>\n<script src=\"https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js\"></script>\n```\n\n- Kích hoạt auto-render ngay sau khi chèn HTML:\n\n```javascript\nif (window.renderMathInElement) {\n    renderMathInElement(contentElem, {\n        delimiters: [\n            { left: '$$', right: '$$', display: true },\n            { left: '$', right: '$', display: false }\n        ],\n        throwOnError: false\n    });\n}\n```\n\n---\n\n### 4. Checklist phòng ngừa & Bài học\n\n- [ ] **Quy chuẩn lưu trữ data:** Khi serialize markdown vào script JS, luôn đảm bảo unescape `\\n` đúng cấp trước khi chuyển vào HTML parser.\n- [ ] **Quy chuẩn công thức toán:** Bất kỳ chuyên đề nào có chứa công thức tính toán (`$`, `$$`) bắt buộc phải có KaTeX trong trang hiển thị.\n- [ ] **Kiểm thử đa môi trường:** Luôn mở test qua local HTTP server (`node server.js` / `start.bat`) thay vì chỉ nhấp đúp mở `file:///` để tránh sai khác về sandbox/CORS.\n"
  },
  {
    "id": "TEMPLATE",
    "category": "kinh-nghiem",
    "title": "📌 [MÃ_BÀI]: [TIÊU ĐỀ QUY TRÌNH / KINH NGHIỆM THỰC CHIẾN]",
    "date": "2026-11-23",
    "tags": [
      "tag2"
    ],
    "summary": "Tình huống thực tế đòi hỏi phải thiết lập quy trình hoặc kinh nghiệm này. Trình bày ngắn gọn, đi thẳng vào vấn đề....",
    "path": "kinh-nghiem/TEMPLATE.md",
    "content": "# 📌 [MÃ_BÀI]: [TIÊU ĐỀ QUY TRÌNH / KINH NGHIỆM THỰC CHIẾN]\n\n- **Ngày ghi:** YYYY-MM-DD\n- **Lĩnh vực / Công nghệ:** #tag1 #tag2\n- **Mức độ quan trọng:** ⭐⭐⭐\n\n---\n\n### 1. Bối cảnh & Động lực (Context)\n*Tình huống thực tế đòi hỏi phải thiết lập quy trình hoặc kinh nghiệm này. Trình bày ngắn gọn, đi thẳng vào vấn đề.*\n\n---\n\n### 2. Các phương án & Lý do lựa chọn (Trade-offs & Decision)\n- **Phương án đã chọn:** ...\n  - *Ưu điểm thực tế:* ...\n  - *Hạn chế / Đánh đổi:* ...\n- **Phương án bị loại bỏ:** ...\n  - *Lý do không chọn:* ...\n\n---\n\n### 3. Quy trình thực hiện chuẩn (Actionable Checklist)\n- [ ] **Bước 1 (Chuẩn bị):** ...\n- [ ] **Bước 2 (Thực thi):** ...\n- [ ] **Bước 3 (Kiểm tra & Bàn giao):** ...\n\n---\n\n### 4. Bài học xương máu (Pitfalls & Pro-tips)\n- ⚠️ **Cạm bẫy cần tránh (Pitfalls):** Những điểm dễ sai sót nhất trong thực tế.\n- 💡 **Mẹo tăng tốc (Pro-tips):** Cách làm tắt an toàn hoặc công cụ hỗ trợ.\n"
  },
  {
    "id": "TEMPLATE",
    "category": "sua-loi",
    "title": "🚨 [MÃ_LỖI]: [TÊN LỖI / HIỆN TƯỢNG RÕ RÀNG]",
    "date": "2026-11-23",
    "tags": [
      "bug #troubleshooting #root-cause"
    ],
    "summary": "🚨 [MÃ_LỖI]: [TÊN LỖI / HIỆN TƯỢNG RÕ RÀNG]",
    "path": "sua-loi/TEMPLATE.md",
    "content": "# 🚨 [MÃ_LỖI]: [TÊN LỖI / HIỆN TƯỢNG RÕ RÀNG]\n\n- **Ngày ghi:** YYYY-MM-DD\n- **Môi trường & Phiên bản:** OS, Node.js/Python version, Package version...\n- **Mức độ ảnh hưởng:** Critical | High | Medium | Low\n- **Tags:** #bug #troubleshooting #root-cause\n\n---\n\n### 1. Hiện tượng & Triệu chứng (Symptom & Feedback Loop)\n> *Trích dẫn chính xác log lỗi, mã trạng thái HTTP hoặc câu lệnh chạy bị fail.*\n\n```text\n[Dán chính xác log lỗi hoặc thông báo lỗi tại đây]\n```\n\n- **Câu lệnh tái hiện lỗi (Minimal Reproducible Command):**\n```bash\n# Câu lệnh hoặc kịch bản chạy tối thiểu gây ra lỗi\n```\n\n---\n\n### 2. Nguyên nhân gốc rễ (Root Cause)\n*Giải thích cơ chế cốt lõi khiến lỗi phát sinh (không đoán mò hay nói chung chung).*\n\n- **Bản chất kỹ thuật:** ...\n- **Yếu tố kích hoạt:** ...\n\n---\n\n### 3. Giải pháp & Các bước khắc phục (Solution & Fix)\n\n#### A. Cách sửa trực tiếp (The Fix)\n```bash\n# Code hoặc lệnh sửa cụ thể\n```\n\n#### B. Kiểm chứng sau khi sửa (Verification)\n- Chạy lại câu lệnh ở mục 1: kết quả chuyển từ FAIL sang PASS.\n\n---\n\n### 4. Checklist phòng ngừa & Bài học hồi quy (Prevention & Regression)\n- [ ] **Rào chắn tự động:** Bổ sung test / lint / type-check để bắt lỗi nếu lặp lại.\n- [ ] **Lưu ý trong tài liệu / config:** ...\n- ⚠️ **Cạm bẫy:** Điểm dễ làm sai khiến lỗi quay trở lại.\n"
  },
  {
    "id": "TEMPLATE",
    "category": "hoc-hoi",
    "title": "💡 [MÃ_CHỦ_ĐỀ]: [TÊN CÔNG NGHỆ / KHÁM PHÁ MỚI]",
    "date": "2026-11-23",
    "tags": [
      "new-tech #learning #research"
    ],
    "summary": "Tóm tắt ngắn gọn trong 2-3 câu, bản chất của công nghệ/kỹ thuật này....",
    "path": "hoc-hoi/TEMPLATE.md",
    "content": "# 💡 [MÃ_CHỦ_ĐỀ]: [TÊN CÔNG NGHỆ / KHÁM PHÁ MỚI]\n\n- **Ngày tìm hiểu:** YYYY-MM-DD\n- **Nguồn tham khảo:** Link/Sách/Tài liệu\n- **Tags:** #new-tech #learning #research\n\n---\n\n### 1. Nó là gì và giải quyết vấn đề gì? (What & Why)\n*Tóm tắt ngắn gọn trong 2-3 câu, bản chất của công nghệ/kỹ thuật này.*\n\n### 2. Điểm nổi bật & So sánh (Pros/Cons & Comparison)\n- **Ưu điểm vượt trội:**\n- **Nhược điểm / Hạn chế:**\n- **So với giải pháp cũ:**\n\n### 3. Ví dụ áp dụng nhanh (Quickstart / Code Snippet)\n```\n[Đoạn code demo hoặc ví dụ thực tế]\n```\n\n### 4. Tiềm năng ứng dụng vào công việc (Actionable Idea)\n*Ý tưởng áp dụng vào các dự án hiện tại của mình.*\n"
  }
];
