# AGENT RULES & OPERATIONAL PRINCIPLES (Cẩm Nang Làm Việc)

> Nghiêm ngặt tuân thủ: Tiết kiệm token, Zero Hallucination, Zero Secret Leakage, Tư Duy Chuyên Đề Tổng Hợp (Topic-Driven), Chống Viết Nhật Ký Vụn Vặt (Anti-Log Slop).

---

### 1. Mục Đích & Bản Chất Dự Án (Work Handbook & Knowledge Base)
- **Tâm thế hoạt động:** Đây là kho lưu trữ **Cẩm nang làm việc, sổ tay chuyên đề thực chiến (Playbooks/Guides), phân tích sự cố (Post-mortems), và nghiên cứu công nghệ (TIL/R&D)** của người dùng.
- **Tiêu chí nội dung (Topic-Driven thay vì Chat-Log):**
  - **CẤM xé nhỏ kiến thức thành từng mẩu vụn:** Không tạo file cho từng câu hỏi/câu trả lời lẻ tẻ trong đoạn hội thoại.
  - **Gom tri thức theo CHUYÊN ĐỀ HOÀN CHỈNH:** Mọi câu hỏi phát sinh, trao đổi chi tiết, mẹo thao tác, lỗi thường gặp thuộc cùng một vấn đề/chủ đề PHẢI được cập nhật, bổ sung trực tiếp vào **DUY NHẤT một tài liệu chuyên đề chuyên sâu** (`CD-xxx` hoặc `KN-xxx` theo chủ đề).
- **Tiêu chuẩn viết theo repo `humanizer` (Anti-AI Slop):**
  - **Tiêu đề cực ngắn gọn, tự nhiên:** Không đặt tiêu đề giật gân, đao to búa lớn kiểu "Cẩm Nang Thực Chiến Toàn Diện Từ A-Z", "Bản Chất Sống Còn", "Chìa Khóa Vàng". Chỉ dùng tên trực diện: `Google Ads Cho Traveloka & Trip.com`, `Google Ads Cho Shopee Affiliate`.
  - **Bỏ văn phong quảng cáo / AI:** Cấm dùng các mẫu câu "Not X but Y" ("Không chỉ là X mà còn là Y"), câu chốt một dòng kịch tính ("Đó mới là thắng lợi thực sự"), hoặc câu dạo đầu rườm rà ("Hãy cùng đi sâu vào...").
  - **Vào thẳng việc:** Nêu thẳng tình huống, số liệu, bảng cột và các bước thao tác thực tế. Viết như một kỹ sư ghi chép cho chính mình.
  - *Phân loại thư mục:*
    - [`kinh-nghiem/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/kinh-nghiem/): Cẩm nang chuyên đề thực chiến, quy trình chuẩn, hướng dẫn toàn diện (Playbooks, Deep Dives).
    - [`sua-loi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/sua-loi/): Nhật ký xử lý lỗi thực tế, nguyên nhân gốc rễ (Root cause), kịch bản tái hiện tối thiểu, cách khắc phục, checklist phòng ngừa.
    - [`hoc-hoi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/hoc-hoi/): Nghiên cứu công nghệ mới, thử nghiệm ý tưởng, tài liệu tham khảo hay.
- **Tiêu chuẩn giao diện theo repo `ui-ux-repo` & `impeccable-repo` (Web App & Reader):**
  - **Nhất quán hệ thống Design Token:** Đồng bộ bảng màu Dark Mode hiện đại (nền `#0b0f19`, card `#111827`, border `#1f2937`, accent `#38bdf8`), typography rõ ràng, phân cấp thị giác mạch lạc.
  - **Công thái học (Ergonomics) & Tiện dụng:** Phím tắt tra cứu (`K`), split-view live preview cho editor, modal tập trung, trạng thái loading/skeleton mượt mà.
  - **Trải nghiệm đọc tối ưu:** Độ rộng cột đọc bài chuẩn (prose max-w-4xl), bảng biểu responsive, code block có nút sao chép nhanh, công thức KaTeX sắc nét.

### 2. Quy Chuẩn Đóng Gói Chuyên Đề (Topic Consolidation Protocol)
1. **Rà soát trước khi tạo mới:**
   - Trước khi tạo file mới, AI bắt buộc kiểm tra xem chủ đề người dùng đang hỏi đã có file chuyên đề nào trong dự án hay chưa.
   - Nếu **ĐÃ CÓ**: Đọc file hiện tại, bổ sung/làm sâu sắc thêm các mục tương ứng trong file đó (Update in-place), tuyệt đối không tạo thêm file mới.
   - Nếu **CHƯA CÓ**: Tạo một file chuyên đề hoàn chỉnh bao quát từ: Bản chất $\rightarrow$ Chiến lược $\rightarrow$ Bảng thiết lập $\rightarrow$ Hướng dẫn thao tác $\rightarrow$ Xử lý sự cố $\rightarrow$ Quy trình ra quyết định.
2. **Định danh & Đặt tên file (Quy tắc ngắn gọn, dễ nhớ):**
   - **Mã chuyên đề:** Đặt mã rõ ràng (`CD-001`, `CD-002`, `SL-001`, `HH-001`).
   - **Tên file ngắn gọn, súc tích (Kebab-case):** CẤM đặt tên file dài dòng, lê thê. Chỉ dùng 2-4 từ khóa cốt lõi, phản ánh đúng bản chất chủ đề để người dùng nhìn lướt qua hoặc gõ tìm kiếm là nhớ ngay.
     - *Ví dụ xấu:* `cd-001-cam-nang-thuc-chien-google-ads-khi-khong-can-thiep-website.md` (quá dài, khó nhớ, khó gõ).
     - *Ví dụ chuẩn:* `cd-001-google-ads-blackbox.md` hoặc `cd-002-facebook-ads-pixel.md`.

3. **Quy chuẩn Metadata & Phân loại chủ đề (Topic Classification):**
   - Mọi tài liệu Markdown bắt buộc có trường **`Chủ đề:`** (hoặc `topic: ...`) ở phần đầu file (ngay sau tiêu đề / mã bài).
   - Danh sách các chủ đề chuẩn để gom nhóm tra cứu:
     - `Google Ads & Tracking`: Chiến dịch tìm kiếm, đo lường GCLID, từ khóa phủ định, tối ưu thầu.
     - `Affiliate Marketing`: Shopee Affiliate, Traveloka, Trip.com, đối soát hoa hồng, P&L.
     - `Kỹ thuật & Giao diện`: Giao diện web, marked.js, KaTeX, responsive layout, CSS.
     - `AI & Automation`: Tự động hóa kịch bản, Gemini API, RAG, công cụ sinh liệu.
   - Khi tạo hoặc cập nhật bài viết, AI bắt buộc điền đúng chủ đề để script `build-data.js` đồng bộ sang giao diện người dùng.

### 3. Đồng Bộ Tra Cứu Tự Động (Automated Dual-Sync Protocol)
Mỗi khi có cập nhật hoặc tạo mới chuyên đề:
1. Cập nhật [`README.md`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/README.md) làm bảng mục lục tra cứu nhanh trong VS Code / Git.
2. **Tự động hóa 100% bằng script:** Chạy `node build-data.js` để tự động quét toàn bộ file markdown và đồng bộ vào [`data.js`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/data.js), tuyệt đối không gõ thủ công payload vào `data.js`.
3. Khởi chạy xem trên trình duyệt qua `start.bat` hoặc `node server.js` (`http://localhost:3000`).
4. Commit Git với thông điệp rõ ràng theo chuẩn Conventional Commits.

### 4. Kỷ Luật Thao Tác & Biên Tập (Content & File Safety)
- **Target chuẩn xác khi edit:** Chuỗi target edit bắt buộc kèm 3-5 dòng ngữ cảnh bao quanh; cấm dùng target ngắn hoặc mơ hồ để tránh ghi đè nhầm nội dung.
- **An toàn Shell:** Ưu tiên tool file; không chạy inline shell chèn `${...}` / backtick tránh lỗi nuốt biến. Môi trường: Windows PowerShell (UTF-8).
- **Git Commit:** Tự động commit sau mỗi lần cập nhật tri thức mới (`docs: update topic ...`).

### 5. Tuyệt Đối Bảo Mật (Zero Secret Leakage)
- **Cấm hardcode secrets:** CẤM ghi thông tin đăng nhập, token, mật khẩu, link tài liệu nội bộ bảo mật, thông tin khách hàng nhạy cảm (PII), API Key vào các file tài liệu hoặc file được Git track.
- **Kinh nghiệm ẩn danh hóa:** Khi lưu kinh nghiệm từ các dự án thực tế, luôn ẩn danh tên đối tác/khách hàng hoặc thông tin bảo mật kinh doanh trừ khi người dùng chủ động cho phép.
- **Soát commit:** Luôn kiểm tra `git diff` trước khi commit.
