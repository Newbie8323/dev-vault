/**
 * CƠ SỞ DỮ LIỆU GHI CHÉP (Tự động cập nhật mỗi khi có bài mới)
 */
window.ARTICLES_DATABASE = [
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
