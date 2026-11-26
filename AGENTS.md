# AGENT RULES & OPERATIONAL PRINCIPLES (DevVault)

> [!CAUTION]
> ## QUY TẮC TỐI THƯỢNG (BẮT BUỘC TUÂN THỦ TRƯỚC TIÊN - PRIORITY #0)
> **NẾU KHÔNG HIỂU RÕ HOẶC THIẾU NGỮ CẢNH: TUYỆT ĐỐI KHÔNG ĐOÁN MÒ, PHẢI DỪNG LẠI VÀ HỎI LẠI CHO CHẮC CHẮN!**
> 
> - Khi nhận yêu cầu tạo chuyên đề, sửa lỗi hay cập nhật tài liệu nhưng chưa rõ phạm vi, mã chủ đề hoặc ngữ cảnh: DỪNG LẠI HỎI NGAY, không tự ý đoán mò rồi tạo file sai vị trí.

---

### 1. Mục Đích & Bản Chất Dự Án (Work Handbook & Knowledge Base)
- **Tâm thế hoạt động:** Đây là kho lưu trữ **DevVault (Sổ tay chuyên đề thực chiến, phân tích sự cố Post-mortems, và nghiên cứu công nghệ TIL/R&D)** của người dùng.
- **Tiêu chí nội dung (Topic-Driven thay vì Chat-Log):**
  - **CẤM xé nhỏ kiến thức thành từng mẩu vụn:** Không tạo file cho từng câu hỏi/câu trả lời lẻ tẻ trong đoạn hội thoại.
  - **Gom tri thức theo CHUYÊN ĐỀ HOÀN CHỈNH:** Mọi câu hỏi phát sinh, trao đổi chi tiết, mẹo thao tác, lỗi thường gặp thuộc cùng một vấn đề/chủ đề PHẢI được cập nhật, bổ sung trực tiếp vào **DUY NHẤT một tài liệu chuyên đề chuyên sâu** (`CD-xxx` hoặc `KN-xxx` theo chủ đề).
- **Tiêu chuẩn viết theo repo `humanizer` (Anti-AI Slop):**
  - **Tiêu đề cực ngắn gọn, tự nhiên:** Không đặt tiêu đề giật gân, đao to búa lớn kiểu "Cẩm Nang Thực Chiến Toàn Diện Từ A-Z", "Bản Chất Sống Còn", "Chìa Khóa Vàng". Chỉ dùng tên trực diện: `Google Ads Cho Traveloka & Trip.com`, `Google Ads Cho Shopee Affiliate`.
  - **Bỏ văn phong quảng cáo / AI:** Cấm dùng các mẫu câu "Not X but Y" ("Không chỉ là X mà còn là Y"), câu chốt một dòng kịch tính ("Đó mới là thắng lợi thực sự"), hoặc câu dạo đầu rườm rà ("Hãy cùng đi sâu vào...").
  - **Vào thẳng việc:** Nêu thẳng tình huống, số liệu, bảng cột và các bước thao tác thực tế. Viết như một kỹ sư ghi chép cho chính mình.
  - *Phân loại & Tiêu chí ranh giới rõ ràng giữa 3 thư mục:*
    - [`kinh-nghiem/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/kinh-nghiem/) (`KN-xxx`): **Quy trình & Phương pháp thực chiến (How-to & SOP)**.
      - *Bản chất:* Những gì đã làm thực tế, đúc rút thành công thức, quy trình từng bước, bảng thiết lập mẫu, checklist kiểm soát chất lượng.
      - *Mục đích:* Mở ra làm theo ngay mà không cần suy nghĩ lại từ đầu.
      - *Ví dụ:* Quy trình chạy Ads Traveloka (`KN-001`), Hướng dẫn phối hợp với AI (`KN-005`).
    - [`sua-loi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/sua-loi/) (`SL-xxx`): **Phân tích sự cố kỹ thuật & Cách khắc phục (Post-mortems & Troubleshooting)**.
      - *Bản chất:* Xử lý bug, lỗi phần mềm, hệ thống hỏng, sự cố hiển thị hoặc build code cụ thể.
      - *Cấu trúc:* Hiện tượng lỗi $\rightarrow$ Nguyên nhân gốc rễ (Root Cause) $\rightarrow$ Giải pháp & Code Diff $\rightarrow$ Checklist phòng ngừa.
      - *Ví dụ:* Lỗi Markdown KaTeX (`SL-001`), Lỗi vỡ giao diện Flexbox & Parser Node.js (`SL-002`).
    - [`hoc-hoi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/hoc-hoi/) (`HH-xxx`): **Khái niệm, Lý thuyết nền tảng & Nghiên cứu (What & Why / TIL / R&D)**.
      - *Bản chất:* Tìm hiểu công nghệ mới, giải thích bản chất thuật ngữ, so sánh các trường phái/công cụ, tài liệu lý thuyết tham khảo.
      - *Mục đích:* Giúp hiểu đúng bản chất để đưa ra quyết định kiến trúc hoặc định hướng học tập, không phải hướng dẫn từng bước.
      - *Ví dụ:* Phân biệt Chatbot vs AI Agent và hệ sinh thái LLM (`HH-001`).

  - *Quy tắc quyết định nhanh (Decision Flow):*
    1. Có phải lỗi kỹ thuật cụ thể vừa xảy ra cần sửa không? $\rightarrow$ **`sua-loi/` (`SL-xxx`)**.
    2. Có phải quy trình làm việc/SOP/checklist để làm theo không? $\rightarrow$ **`kinh-nghiem/` (`KN-xxx`)**.
    3. Có phải kiến thức, định nghĩa, cơ chế hoạt động, so sánh công nghệ không? $\rightarrow$ **`hoc-hoi/` (`HH-xxx`)**.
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
   - **Mã chuyên đề:** Đặt mã rõ ràng (`KN-001`, `KN-002`, `SL-001`, `HH-001`).
   - **Tên file ngắn gọn, súc tích (Kebab-case):** CẤM đặt tên file dài dòng, lê thê. Chỉ dùng 2-4 từ khóa cốt lõi, phản ánh đúng bản chất chủ đề để người dùng nhìn lướt qua hoặc gõ tìm kiếm là nhớ ngay.
     - *Ví dụ xấu:* `kn-001-cam-nang-thuc-chien-google-ads-khi-khong-can-thiep-website.md` (quá dài, khó nhớ, khó gõ).
     - *Ví dụ chuẩn:* `kn-001-google-ads-blackbox.md` hoặc `kn-002-facebook-ads-pixel.md`.

3. **Quy chuẩn Metadata & Phân loại chủ đề (Topic Classification):**
   - Mọi tài liệu Markdown bắt buộc có trường **`Chủ đề:`** (hoặc `topic: ...`) ở phần đầu file (ngay sau tiêu đề / mã bài).
   - **Tên chủ đề phải cực ngắn gọn (1 - 2 từ):** Tránh đặt tên ghép dài dòng lê thê làm chật hẹp giao diện và khó nhớ.
   - Các chủ đề mẫu ngắn gọn:
     - `Google Ads`: Chiến dịch tìm kiếm, từ khóa, phủ định, giá thầu.
     - `Affiliate`: Shopee, Traveloka, Trip.com, đối soát, hoa hồng.
     - `Kỹ thuật`: Web App, Marked.js, KaTeX, cấu hình hệ thống.
     - `AI`: Gemini API, Prompting, RAG, tự động hóa.
   - Khi tạo hoặc cập nhật bài viết, AI bắt buộc điền đúng chủ đề ngắn để script `build-data.js` đồng bộ sang giao diện người dùng.

4. **Quy chuẩn Đồng bộ Thẻ # (Tags Protocol - Single Source of Truth):**
   - Mọi bài viết PHẢI khai báo trường `> **Tags:** tag1, tag2, tag3` ở phần thông tin đầu bài.
   - **Bắt buộc đối soát với từ điển chuẩn [`TAGS-TAXONOMY.md`](file:///E:/DevSpace/Main_Projects/DevVault/TAGS-TAXONOMY.md):**
     - Tuyệt đối KHÔNG tự ý tạo tag đồng nghĩa, tag tự do, tag viết hoa hay tag có dấu tiếng Việt.
     - Dùng định dạng `kebab-case` chữ thường (ví dụ: `google-ads`, `search-terms`, `bug-fix`).
     - Mỗi bài gắn từ **2 đến 5 tags** theo công thức 3 lớp: *(1) Lĩnh vực chủ đạo* $\rightarrow$ *(2) Khái niệm/Kỹ thuật cốt lõi* $\rightarrow$ *(3) Hành động/Quy trình*.
     - Nếu có thuật ngữ công nghệ mới chưa có trong từ điển: Thêm ngay tag đó vào `TAGS-TAXONOMY.md` trước khi gắn vào bài.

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
