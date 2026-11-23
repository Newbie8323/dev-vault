/**
 * CƠ SỞ DỮ LIỆU GHI CHÉP (Tự động cập nhật mỗi khi có bài mới)
 */
window.ARTICLES_DATABASE = [
  {
    id: "CD-001",
    category: "kinh-nghiem",
    title: "Cẩm Nang Thực Chiến Google Ads: Quản Trị, Đo Lường & Báo Cáo Khi Không Thể Can Thiệp Website",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "blackbox-web", "tracking", "bidding", "reporting", "kinh-nghiem"],
    summary: "Cẩm nang chuyên đề tổng hợp đầy đủ từ A-Z: Tư duy chạy ads trang đích hộp đen, chiến lược đấu thầu & từ khóa, phân biệt các loại cột chuyển đổi (By Conv. Time), bảng cột cho 3 kịch bản đo lường, bộ 5 cột tùy chỉnh thực chiến, hướng dẫn thao tác click-by-click và quy trình soát chiến dịch 2 phút hàng ngày.",
    path: "kinh-nghiem/cd-001-cam-nang-thuc-chien-google-ads-khi-khong-can-thiep-website.md",
    content: `# [CD-001] Cẩm Nang Thực Chiến Google Ads: Không Can Thiệp Website\\n\\n### 1. Bản chất & Đấu thầu:\\n- Khi không can thiệp được web, cấm dùng Smart Bidding (Target CPA, Maximize Conversions) khi chưa có data chuyển đổi đổ về.\\n- Bắt buộc dùng Maximize Clicks có trần Max CPC hoặc Manual CPC.\\n- Chặn click rác: Bỏ Broad match, đưa điều kiện/giá vào mẫu quảng cáo, dùng Call Assets & Lead Form Assets.\\n\\n### 2. Phân biệt cột chuyển đổi:\\n- **Lượt chuyển đổi (Mặc định):** Ghi nhận về ngày bấm click, dùng cho Media Buyer tối ưu máy học.\\n- **Conversions (by conv. time):** Ghi nhận vào ngày khách thực sự chốt đơn, dùng đối soát với kế toán/CRM.\\n- **Lượt chuyển đổi vs Tất cả:** Chỉ dùng Lượt chuyển đổi (mục tiêu chính) để tính CPA, bỏ qua Tất cả chuyển đổi (bị lẫn mục tiêu phụ ảo).\\n\\n### 3. Bộ 5 cột tùy chỉnh thực chiến:\\n1. CPA Chuyển Đổi Thực = Chi phí / Lượt chuyển đổi (lọc hành động chính).\\n2. CVR Mobile (%) = Lượt chuyển đổi(Mobile) / Lượt nhấp(Mobile).\\n3. Chi Phí / Ngày = Chi phí / report_days_count().\\n4. Tổng Mất Hiển Thị (%) = Search lost IS (budget) + Search lost IS (rank).\\n5. Cảnh Báo CPA = if(Chi phí / Lượt chuyển đổi > [Ngưỡng], "VƯỢT TRẦN", "AN TOÀN").\\n\\n### 4. Xử lý lỗi giao diện & Thao tác:\\n- Tìm mục Conversion action: Gõ 'action' vào ô tìm kiếm ở bảng phân đoạn bên phải hoặc cuộn xuống dưới cùng.\\n- Nếu tài khoản chỉ có 1 chuyển đổi duy nhất: Công thức Chi phí / Lượt chuyển đổi đã đúng 100%, không cần lọc.`
  },
  {
    id: "KN-001",
    category: "kinh-nghiem",
    title: "Mẫu ghi chép kinh nghiệm & Quy trình chuẩn (Best Practice)",
    date: "2026-11-23",
    tags: ["quy-trinh", "best-practice", "template"],
    summary: "Khuôn mẫu chuẩn để ghi lại bài học kinh nghiệm, quy trình bàn giao dự án với checklist cụ thể.",
    path: "kinh-nghiem/TEMPLATE.md",
    content: `# 📌 [MÃ_BÀI]: [TIÊU ĐỀ KINH NGHIỆM / QUY TRÌNH]\n\n- **Ngày ghi:** 2026-11-23\n- **Lĩnh vực / Công nghệ:** #quy-trinh #best-practice\n- **Mức độ quan trọng:** ⭐⭐⭐\n\n---\n\n### 1. Bối cảnh & Vấn đề (Context)\n*Mô tả ngắn gọn tình huống thực tế xảy ra trong công việc/dự án.*\n\n### 2. Nguyên tắc & Cách tiếp cận (Core Principle & Solution)\n*Giải pháp được áp dụng và lý do vì sao chọn cách này thay vì cách khác.*\n\n### 3. Quy trình thực hiện / Checklist (Actionable Steps)\n- [ ] Bước 1: Chuẩn bị môi trường & tài liệu\n- [ ] Bước 2: Thực thi các bước theo checklist\n\n### 4. Bài học xương máu (Key Takeaways / Pitfalls)\n- ⚠️ **Cạm bẫy cần tránh:** Cấm đoán mò khi chưa đủ chứng cứ log/error.\n- 💡 **Mẹo tăng tốc / tối ưu:** Lưu lại các lệnh thường dùng thành snippet.`
  },
  {
    id: "SL-001",
    category: "sua-loi",
    title: "Mẫu nhật ký sửa lỗi (Troubleshooting & Post-mortem)",
    date: "2026-11-23",
    tags: ["troubleshooting", "debug", "post-mortem"],
    summary: "Khuôn mẫu phân tích nguyên nhân gốc rễ (Root Cause) và checklist chống tái diễn cho các lỗi gặp phải.",
    path: "sua-loi/TEMPLATE.md",
    content: `# 🚨 [MÃ_LỖI]: [TÊN LỖI / HIỆN TƯỢNG]\n\n- **Ngày ghi:** 2026-11-23\n- **Môi trường:** Windows PowerShell / Node.js\n- **Tags:** #bug #fix #troubleshooting\n\n---\n\n### 1. Hiện tượng & Triệu chứng (Symptom / Error Log)\n\`\`\`\nToken '&&' is not a valid statement separator in this version.\n\`\`\`\n\n### 2. Nguyên nhân gốc rễ (Root Cause)\nPowerShell 5.1 mặc định trên Windows không hỗ trợ toán tử \`&&\` như Bash, chỉ hỗ trợ từ PowerShell 7+ hoặc dùng dấu chấm phẩy \`;\`.\n\n### 3. Cách khắc phục từng bước (Fix / Solution)\nDùng dấu chấm phẩy \`;\` để nối các lệnh độc lập trong PowerShell.\n\n### 4. Cách phòng ngừa tái diễn (Prevention Checklist)\n- [ ] Luôn kiểm tra shell đang chạy trước khi gõ lệnh nối.`
  },
  {
    id: "HH-001",
    category: "hoc-hoi",
    title: "Mẫu ghi chép tìm tòi công nghệ mới (TIL / Research)",
    date: "2026-11-23",
    tags: ["learning", "research", "til"],
    summary: "Khuôn mẫu đúc kết thư viện, công cụ, hoặc kỹ thuật mới học được cùng tiềm năng áp dụng vào công việc.",
    path: "hoc-hoi/TEMPLATE.md",
    content: `# 💡 [MÃ_CHỦ_ĐỀ]: [TÊN CÔNG NGHỆ / KHÁM PHÁ MỚI]\n\n- **Ngày tìm hiểu:** 2026-11-23\n- **Nguồn tham khảo:** Tài liệu chính thức\n- **Tags:** #new-tech #learning #research\n\n---\n\n### 1. Nó là gì và giải quyết vấn đề gì? (What & Why)\n*Tóm tắt ngắn gọn trong 2-3 câu, bản chất của công nghệ/kỹ thuật này.*\n\n### 2. Điểm nổi bật & So sánh (Pros/Cons & Comparison)\n- **Ưu điểm vượt trội:** Tối ưu hiệu năng, giao diện thân thiện.\n- **Nhược điểm / Hạn chế:** Cần cấu hình ban đầu.\n\n### 3. Ví dụ áp dụng nhanh (Quickstart)\n\`\`\`javascript\nconsole.log("Ready to use!");\n\`\`\`\n\n### 4. Tiềm năng ứng dụng vào công việc\n*Áp dụng trực tiếp vào dự án hiện tại.*`
  }
];