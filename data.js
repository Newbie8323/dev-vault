/**
 * CƠ SỞ DỮ LIỆU GHI CHÉP (Tự động cập nhật mỗi khi có bài mới)
 */
window.ARTICLES_DATABASE = [
  {
    id: "KN-012",
    category: "kinh-nghiem",
    title: "Khắc Phục Hiện Tượng: Tìm Mục Conversion Action Ở Đâu Trong Cột Tùy Chỉnh Google Ads",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "troubleshooting", "conversion-source", "conversion-action", "kinh-nghiem"],
    summary: "Giải thích giao diện tiếng Anh thực tế trong khung lọc Lượt chuyển đổi: vị trí ô tìm kiếm kính lúp, mục Conversion source (Nguồn chuyển đổi) và Conversion action khi cuộn chuột.",
    path: "kinh-nghiem/kn-012-khac-phuc-khong-thay-conversion-action-trong-cot-tuy-chinh.md",
    content: `# [KN-012] Tìm Mục Conversion Action Ở Đâu Trong Cột Tùy Chỉnh\\n\\n### 1. Phân tích ảnh thực tế:\\nTrong bảng 'Lọc Lượt chuyển đổi theo' bên phải:\\n1. Có ô **Tìm kiếm (kính lúp)** trên cùng -> Gõ 'action' để tìm nhanh.\\n2. Mục **Conversion source** (Nguồn chuyển đổi) -> Xổ ra để chọn Website, App, Phone calls hoặc Import.\\n3. **Cuộn chuột xuống:** Mục Conversion action thường nằm dưới mục Top vs. Other.\\n\\n### 2. Nếu tài khoản chỉ có 1 chuyển đổi duy nhất:\\nKhông cần lọc phân đoạn, công thức \`Chi phí / Lượt chuyển đổi\` như trên ảnh đã hoàn toàn chuẩn xác, chỉ cần bấm nút Lưu.`
  },
  {
    id: "KN-011",
    category: "kinh-nghiem",
    title: "Tùy Biến Cột Tùy Chỉnh Khi Đo Chuyển Đổi Không Phải Cuộc Gọi",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "lead-form", "purchase", "crm", "roas", "kinh-nghiem"],
    summary: "Cách cấu hình cột tùy chỉnh chính xác khi loại chuyển đổi là Form, Lead CRM, Đơn hàng (Purchase), Đăng ký (Sign-up) hoặc App, kèm công thức tính ROAS thực tế.",
    path: "kinh-nghiem/kn-011-tuy-bien-cot-tuy-chinh-khi-do-chuyen-doi-khong-phai-cuoc-goi.md",
    content: `# [KN-011] Tùy Biến Cột Tùy Chỉnh Khi Đo Chuyển Đổi Không Phải Cuộc Gọi\\n\\n### 1. Thay đổi cốt lõi ở Cột 1 (CPA Thực Tế):\\n- Tên cột: Đổi thành \`CPA Lead\`, \`CPA Form\`, \`CPA Đơn Hàng\` hoặc \`CPA Đăng Ký\`.\\n- Công thức: \`Chi phí / Lượt chuyển đổi\` -> Ở bảng lọc phân đoạn bên phải, cuộn xuống mục **Hành động chuyển đổi** và tích chọn đúng tên hành động chuyển đổi của bạn (ví dụ: Submit form, Purchase, Đăng ký).\\n- Định dạng: Tiền tệ.\\n\\n### 2. Cột 2 (CVR Mobile):\\nVẫn giữ nguyên: \`Lượt chuyển đổi(Mobile) / Lượt nhấp(Mobile)\`. Giúp kiểm tra xem form hoặc giao diện web trên điện thoại có chốt đơn tốt hay không.\\n\\n### 3. Cột ROAS Thực Tế (Nếu có doanh thu):\\n- Tên cột: \`ROAS Thực Tế\`\\n- Công thức: \`Giá trị chuyển đổi / Chi phí\`\\n- Định dạng: Số hoặc Số phần trăm.`
  },
  {
    id: "KN-010",
    category: "kinh-nghiem",
    title: "Hướng Dẫn Từng Bước Thiết Lập 5 Cột Tùy Chỉnh Trên Giao Diện Google Ads",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "step-by-step", "ui-guide", "formulas", "kinh-nghiem"],
    summary: "Hướng dẫn thao tác trực quan từng bước: nhập tên vào ô nào, chọn định dạng tiền tệ/phần trăm/văn bản ra sao, cách chọn bộ lọc phân đoạn bên phải và cách lưu bộ preset.",
    path: "kinh-nghiem/kn-010-huong-dan-thao-tac-tao-5-cot-tuy-chinh-google-ads.md",
    content: `# [KN-010] Hướng Dẫn Từng Bước Tạo 5 Cột Tùy Chỉnh\\n\\n### 1. Bản đồ ô nhập:\\n- Ô 1: Tên (ngắn gọn dưới 40 ký tự)\\n- Ô 2: Mô tả\\n- Ô 3: Định dạng dữ liệu (Tiền tệ / Số phần trăm / Số / Văn bản)\\n- Khung 4: Khung trắng gõ công thức hoặc bấm nút + Cột, + Chức năng\\n- Nút 5: Nút Lưu ở góc dưới phải.\\n\\n### 2. Thao tác 5 cột cốt lõi:\\n- Cột 1 (CPA Cuộc gọi): Chi phí / Lượt chuyển đổi (bảng phải tích chọn hành động Cuộc gọi) -> Định dạng: Tiền tệ.\\n- Cột 2 (CVR Mobile): Lượt chuyển đổi (Mobile) / Lượt nhấp (Mobile) -> Định dạng: Số phần trăm.\\n- Cột 3 (Chi phí / Ngày): Chi phí / report_days_count() -> Định dạng: Tiền tệ.\\n- Cột 4 (Tổng mất hiển thị): Search lost IS (budget) + Search lost IS (rank) -> Định dạng: Số phần trăm.\\n- Cột 5 (Cảnh báo CPA): if(Chi phí / Lượt chuyển đổi > 150000, 'CẦN TỐI ƯU', 'HIỆU QUẢ') -> Định dạng: Văn bản.`
  },
  {
    id: "KN-009",
    category: "kinh-nghiem",
    title: "Bộ Cột Tùy Chỉnh Chuyên Biệt Khi Ghi Nhận Được Chuyển Đổi Nhưng Không Can Thiệp Web",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "no-web-access", "cpa", "mobile-cvr", "daily-burn", "kinh-nghiem"],
    summary: "5 cột tùy chỉnh (Custom Columns) đắt giá nhất kèm công thức và lý do khi chạy Google Ads trong điều kiện đo được chuyển đổi nhưng trang web là hộp đen (CPA cuộc gọi vi mô, CVR mobile, tốc độ đốt ngân sách ngày, cảnh báo logic IF).",
    path: "kinh-nghiem/kn-009-bang-cot-tuy-chinh-khi-ghi-nhan-chuyen-doi-khong-can-thiep-web.md",
    content: `# [KN-009] Bộ Cột Tùy Chỉnh Chuyên Biệt Khi Ghi Nhận Chuyển Đổi (Không Can Thiệp Web)\\n\\n### 1. 5 Cột tùy chỉnh cần tạo ngay:\\n1. **CPA Hành Động Chính (Tiền tệ):** \`Chi phí / Lượt chuyển đổi(Hành động: Cuộc gọi hoặc Lead ngoại vi)\`. Lý do: Không bị pha loãng bởi chuyển đổi rác.\\n2. **CVR Mobile (%):** \`Lượt chuyển đổi(Mobile) / Lượt nhấp(Mobile)\`. Lý do: Đánh giá ngay web trên điện thoại chốt tốt hay dở để tăng/giảm giá thầu thiết bị.\\n3. **Chi Phí / Ngày (Tiền tệ):** \`Chi phí / report_days_count()\`. Lý do: Biết chính xác tốc độ đốt tiền hàng ngày dù chọn xem bất kỳ phạm vi ngày nào.\\n4. **Tổng Mất Hiển Thị (%):** \`Search Lost IS (budget) + Search Lost IS (rank)\`. Lý do: Đo dư địa thị trường để tăng ngân sách khi nhóm đang có CPA rẻ.\\n5. **Cảnh Báo CPA (Văn bản):** \`if(Chi phí/Lượt chuyển đổi > Ngưỡng, "CẦN TỐI ƯU", "HIỆU QUẢ")\`. Lý do: Đèn tín hiệu trực quan giúp quản trị nhanh trong 2 phút.\\n\\n### 2. Quy trình ra quyết định:\\n- Cảnh báo 'CẦN TỐI ƯU' -> Soát Cụm từ tìm kiếm phủ định từ khóa rác hoặc hạ CPC.\\n- CVR Mobile cao vượt trội -> Giảm giá thầu máy tính bàn (-80% hoặc -100%).\\n- CPA rẻ & Tổng mất hiển thị > 30% -> Bơm thêm tiền.`
  },
  {
    id: "KN-008",
    category: "kinh-nghiem",
    title: "Khai Thác Triệt Để Tính Năng Tạo Cột Tùy Chỉnh (Custom Columns) Trên Google Ads",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "formulas", "micro-filtering", "cpa", "kinh-nghiem"],
    summary: "Bản chất của Tạo cột tùy chỉnh trong Google Ads, giải mã giao diện thiết lập, và 7 công thức thực chiến (CPA vi mô theo hành vi, CVR mobile, tính lợi nhuận gộp, cảnh báo điều kiện IF).",
    path: "kinh-nghiem/kn-008-khai-thac-tinh-nang-tao-cot-tuy-chinh-google-ads.md",
    content: `# [KN-008] Khai Thác Tính Năng Tạo Cột Tùy Chỉnh (Custom Columns) Trên Google Ads\\n\\n### 1. Bản chất:\\nCho phép tự viết công thức toán (+, -, *, /), áp dụng hàm logic if(), đếm ngày report_days_count(), và quan trọng nhất là LỌC VI MÔ (Micro-filter) một số liệu theo Thiết bị, Hành động chuyển đổi cụ thể.\\n\\n### 2. Các công thức thực chiến đắt giá:\\n1. **CPA Cuộc Gọi riêng biệt:** \`Chi phí / Lượt chuyển đổi(Hành động: Cuộc gọi)\`\\n2. **Tỷ lệ chuyển đổi Mobile:** \`Lượt chuyển đổi(Mobile) / Lượt nhấp(Mobile)\`\\n3. **Chi phí trung bình ngày thực tế:** \`Chi phí / report_days_count()\`\\n4. **Lợi nhuận gộp ước tính:** \`(Lượt chuyển đổi * Lợi nhuận 1 đơn) - Chi phí\`\\n5. **Tổng tỷ lệ mất hiển thị:** \`Search Lost IS (budget) + Search Lost IS (rank)\`\\n6. **Gắn cờ cảnh báo:** \`if(Chi phí / Lượt chuyển đổi > 150000, "CẦN TỐI ƯU", "ỔN ĐỊNH")\`\\n\\n### 3. Quy chuẩn đặt tên & định dạng:\\n- Chọn đúng định dạng: Tiền tệ, Phần trăm %, Số hoặc Văn bản.\\n- Khi có chuyển đổi = 0, Google tự hiện gạch ngang '--', không gây lỗi bảng.`
  },
  {
    id: "KN-007",
    category: "kinh-nghiem",
    title: "Phân Biệt Các Cột Chuyển Đổi Trên Google Ads (Đặc Biệt: By Conv. Time)",
    date: "2026-11-23",
    tags: ["google-ads", "conversions", "by-conv-time", "all-conversions", "kinh-nghiem"],
    summary: "Giải thích rõ ràng sự khác biệt giữa Lượt chuyển đổi (By Click Time - hồi tố về ngày click) và Conversions by conv. time (tính đúng ngày khách mua hàng), cùng phân loại 4 tầng cột trong cài đặt Google Ads.",
    path: "kinh-nghiem/kn-007-phan-biet-cac-cot-chuyen-doi-by-conv-time-google-ads.md",
    content: `# [KN-007] Phân Biệt Các Cột Chuyển Đổi Trên Google Ads\n\n### 1. Khác biệt cốt lõi: Conversions vs Conversions (by conv. time)\n- **Lượt chuyển đổi (Mặc định - By Click Time):** Ghi nhận đơn về ngày khách BẤM vào quảng cáo. Số liệu quá khứ sẽ bị thay đổi (hồi tố). Dùng để TỐI ƯU CHIẾN DỊCH VÀ MÁY HỌC.\n- **Conversions (by conv. time):** Ghi nhận đơn vào đúng ngày KHÁCH THỰC HIỆN HÀNH VI (ngày chốt). Số liệu quá khứ cố định. Dùng để ĐỐI SOÁT KẾ TOÁN/CRM theo ngày.\n\n### 2. Ví dụ thực tế:\nThứ 2 khách bấm click (50k). Thứ 6 khách mới chốt đơn.\n- Cột mặc định: Thứ 2 có 1 chuyển đổi. (Thứ 6 = 0)\n- Cột By conv. time: Thứ 6 có 1 chuyển đổi. (Thứ 2 = 0)\n\n### 3. Phân biệt Lượt chuyển đổi vs Tất cả lượt chuyển đổi:\n- **Lượt chuyển đổi:** Chỉ đếm Mục tiêu chính (Primary - Mua, gọi, form). Thuật toán dùng chỉ số này để học.\n- **Tất cả lượt chuyển đổi:** Gộp cả Mục tiêu chính + Mục tiêu phụ (Secondary - xem trang, nút phụ).`
  },
  {
    id: "KN-006",
    category: "kinh-nghiem",
    title: "Thiết Lập Bảng Cột Google Ads Khi Ghi Nhận Được Chuyển Đổi Nhưng Không Can Thiệp Web",
    date: "2026-11-23",
    tags: ["google-ads", "offline-conversions", "imported-conversions", "cpa", "custom-columns"],
    summary: "Cấu hình 12 cột chuẩn khi chuyển đổi được bắn ngược về Google Ads (qua CRM, Webhook, Offline Conversion Import) dù không thể can thiệp trực tiếp vào website.",
    path: "kinh-nghiem/kn-006-bang-cot-google-ads-khi-ghi-nhan-chuyen-doi-ngoai-vi.md",
    content: `# [KN-006] Bảng Cột Google Ads Khi Ghi Nhận Được Chuyển Đổi (Không Can Thiệp Web)\n\n### 1. Bản chất:\nChuyển đổi được ghi nhận và import ngược về Google Ads (qua GCLID, CRM, GA4 hoặc Webhook). Lúc này Google Ads ĐÃ CÓ DATA CHUYỂN ĐỔI THỰC TẾ.\n\n### 2. Bộ 12 cột ưu tiên:\n1. Campaign / Ad group\n2. Status\n3. Conversions (Lượt chuyển đổi thực tế được đẩy về)\n4. Cost / conv. (CPA thực tế)\n5. Conv. rate (Tỷ lệ chuyển đổi)\n6. Cost (Tổng chi phí)\n7. Clicks\n8. Avg. CPC\n9. CTR\n10. Search Impr. share\n11. Search lost IS (budget) (Tăng tiền nếu CPA rẻ mà chỉ số này cao)\n12. Search lost IS (rank)\n\n### 3. Lưu ý sống còn:\n- ĐƯỢC PHÉP dùng Smart Bidding (Target CPA, Maximize Conversions) khi đã có tối thiểu 20-30 chuyển đổi import/tháng.\n- VẪN BỎ cột Landing page experience vì không sửa được web.`
  },
  {
    id: "KN-005",
    category: "kinh-nghiem",
    title: "Bảng Cột Google Ads Khi Đo Chuyển Đổi Bằng Phần Mềm Thứ Ba",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "3rd-party-tracker", "cost-control"],
    summary: "Bộ 10 cột thực chiến tập trung vào kiểm soát chi phí (Cost), chất lượng click (Avg. CPC, CTR) và thị phần hiển thị khi dữ liệu chuyển đổi được đo hoàn toàn bằng phần mềm thứ ba.",
    path: "kinh-nghiem/kn-005-bang-cot-google-ads-khi-do-chuyen-doi-bang-phan-mem-ngoai.md",
    content: `# [KN-005] Bảng Cột Google Ads Khi Đo Chuyển Đổi Bằng Phần Mềm Thứ Ba\n\n### 1. Tên cột đề xuất:\n\`[External-Tracker] Traffic & Cost Control\`\n\n### 2. 10 chỉ số cốt lõi:\n1. Campaign / Ad group (Chiến dịch / Nhóm)\n2. Status (Trạng thái)\n3. Cost (Chi phí - Dùng chia cho chuyển đổi ngoài để tính Real CPA)\n4. Clicks (Lượt nhấp - Đối soát với traffic ghi nhận ở phần mềm ngoài)\n5. Avg. CPC (CPC trung bình)\n6. CTR (Tỷ lệ nhấp)\n7. Impressions (Lượt hiển thị)\n8. Search Impr. share (Thị phần hiển thị)\n9. Search lost IS (budget) (Mất do ngân sách)\n10. Search lost IS (rank) (Mất do thứ hạng)\n\n### 3. Công thức đối soát:\n- Real CPA = Cost (Google Ads) / Conversions (Phần mềm ngoài)\n- Tỷ lệ thất thoát click thông thường cho phép: 5% - 12%. Nếu lệch > 20% cần kiểm tra server/click tặc.`
  },
  {
    id: "KN-004",
    category: "kinh-nghiem",
    title: "Thiết Lập Bảng Cột Google Ads Chuyên Dụng Khi Không Thể Can Thiệp Website",
    date: "2026-11-23",
    tags: ["google-ads", "custom-columns", "preset", "no-web-access", "traffic-quality"],
    summary: "Quy ước đặt tên preset `[No-Web]` và bảng thứ tự 15 cột thực chiến giúp kiểm soát tối đa chất lượng click, chi phí CPC và cuộc gọi ngoại vi.",
    path: "kinh-nghiem/kn-004-bang-cot-google-ads-khi-khong-can-thiep-web.md",
    content: `# [KN-004] Thiết Lập Bảng Cột Google Ads Khi Không Thể Can Thiệp Website\n\n### 1. Tên bảng cột đề xuất:\n- Tiếng Việt: \`[No-Web] Kiểm Soát Click & Cuộc Gọi\`\n- Tiếng Anh: \`[No-Web] High-Intent Traffic & Calls\`\n\n### 2. Các chỉ số sống còn cần theo dõi:\n1. Phone calls & PTR (Cuộc gọi Google tự đo ngoại vi)\n2. Search Terms (Cụm từ tìm kiếm thực tế - rà soát phủ định)\n3. Avg. CPC & Cost (Giữ giá click ở mức an toàn)\n4. CTR & Expected CTR (Độ liên quan giữa tiêu đề và từ khóa)\n5. Search Impr. share & Search lost IS (rank) (Thị phần & vị trí hiển thị)\n\n### 3. Các cột BẮT BUỘC LOẠI BỎ:\n- Bỏ toàn bộ: Conversions, Cost / conv. (CPA), Conv. rate, ROAS, Landing page experience.`
  },
  {
    id: "KN-003",
    category: "kinh-nghiem",
    title: "Chiến Lược Tối Ưu Google Ads Khi Không Thể Can Thiệp Website",
    date: "2026-11-23",
    tags: ["google-ads", "no-web-access", "conversion-tracking", "call-ads", "toi-uu-chien-dich"],
    summary: "Giải pháp điều chỉnh bộ cột và chiến lược đấu thầu/từ khóa khi không thể gắn mã chuyển đổi trên website đối tác/công ty (Black-box Website).",
    path: "kinh-nghiem/kn-003-toi-uu-google-ads-khi-khong-can-thiep-duoc-website.md",
    content: `# [KN-003] Tối Ưu Google Ads Khi Không Can Thiệp Được Website\n\n### 1. Vấn đề cốt lõi:\nKhông gắn được mã chuyển đổi (Google Tag/GTM) $\\rightarrow$ Cột Conversions, Conv. rate, Cost/conv. bị mù số liệu.\n\n### 2. Thay đổi bộ cột báo cáo:\n- Bỏ qua cột Conversions web.\n- Đưa lên đầu: Phone Calls (Cuộc gọi), Search Terms, CTR, Avg. CPC, Search Impr. share.\n\n### 3. Giải pháp thực chiến:\n1. **Chuyển đổi ngoại vi:** Dùng Call-only Ads (quảng cáo chỉ gọi điện) và Lead Form Extension (form điền ngay trên Google).\n2. **Siết chặt từ khóa:** CẤM dùng Broad Match. Chỉ dùng Phrase & Exact Match.\n3. **Lọc khách từ mẫu quảng cáo:** Ghi giá trực tiếp hoặc điều kiện phục vụ vào tiêu đề để người không có nhu cầu không click.\n4. **Giá thầu:** Dùng Maximize Clicks (có trần Max CPC) hoặc Manual CPC, KHÔNG dùng Target CPA/Max Conversions.`
  },
  {
    id: "KN-002",
    category: "kinh-nghiem",
    title: "Cẩm Nang & Bảng Cột Dữ Liệu Thực Chiến Trên Google Ads",
    date: "2026-11-23",
    tags: ["google-ads", "metrics", "custom-columns", "toi-uu-chien-dich", "kinh-nghiem"],
    summary: "Bảng thiết lập cột chuẩn 15 chỉ số cốt lõi trên Google Ads (Search, Display, Performance Max) giúp kiểm soát chi phí, chuyển đổi và ra quyết định tối ưu chính xác.",
    path: "kinh-nghiem/kn-002-google-ads-cot-du-lieu-thuc-chien.md",
    content: `# [KN-002] Cẩm Nang & Bảng Cột Dữ Liệu Thực Chiến Trên Google Ads\n\n### 1. Nguyên tắc chọn cột\nMột cột số liệu chỉ có giá trị khi nó trả lời được:\n1. Tiền đang tiêu vào đâu và có bị lãng phí không?\n2. Có chuyển đổi ra hành vi thực tế (gọi điện, lead, đơn) không?\n3. Vị trí quảng cáo & tỷ lệ tiếp cận đối thủ ra sao?\n\n### 2. Bộ 15 cột thực chiến khuyến nghị:\n1. Campaign / Ad group (Chiến dịch / Nhóm QC)\n2. Status (Trạng thái)\n3. Budget (Ngân sách)\n4. Cost (Chi phí)\n5. Conversions (Lượt chuyển đổi)\n6. Cost / conv. (CPA - Chi phí/chuyển đổi)\n7. Conv. rate (Tỷ lệ chuyển đổi trang đích)\n8. Clicks (Lượt nhấp)\n9. Impressions (Lượt hiển thị)\n10. CTR (Tỷ lệ nhấp)\n11. Avg. CPC (Chi phí/nhấp chuột)\n12. Search Impr. share (Tỷ lệ hiển thị TK)\n13. Search lost IS (budget) (Mất do ngân sách)\n14. Search lost IS (rank) (Mất do thứ hạng)\n15. Quality Score (Điểm chất lượng - Tab Từ khóa)\n\n### 3. Case study chẩn đoán nhanh:\n- **CTR cao nhưng Conv. rate thấp:** Web tải chậm hoặc form lỗi, landing page không khớp mẫu tin.\n- **Search lost IS (budget) > 40% & CPA rẻ:** Tăng thêm 20-30% ngân sách ngày để vét thêm khách.\n- **Search lost IS (rank) cao:** Cải thiện Ad Relevance, CTR dự kiến hoặc tăng Max CPC.`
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
