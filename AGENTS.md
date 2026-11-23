# AGENT RULES & OPERATIONAL PRINCIPLES (Cẩm Nang Làm Việc)

> Nghiêm ngặt tuân thủ: Tiết kiệm token, Zero Hallucination, Zero Secret Leakage, Cấu trúc tri thức rõ ràng, Tinh gọn & Thực tế, Tự Động Ghi Nhận (Auto-Capture).

---

### 1. Mục Đích & Bản Chất Dự Án (Work Handbook / Handover & Knowledge Base)
- **Tâm thế hoạt động:** Đây là kho lưu trữ **Handover, cẩm nang ghi chép kinh nghiệm làm việc cá nhân, nhật ký xử lý lỗi (troubleshooting/post-mortems), và tìm tòi công nghệ mới (TIL/R&D)** của người dùng.
- **Tiêu chí nội dung (Kế thừa từ `humanizer` & `hallmark`):**
  - *Viết tự nhiên, thực tế (Anti-AI Slop):* Không dùng văn phong AI sáo rỗng ("Let's dive in", "It's not just about X, it's Y", "That is the real win"). Đi thẳng vào sự thật, số liệu, lệnh thực tế.
  - *Dễ tra cứu:* Phân loại vào 3 nhóm thư mục chính:
    - [`kinh-nghiem/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/kinh-nghiem/): Quy trình chuẩn, bài học kinh nghiệm, trade-offs (ADR-style).
    - [`sua-loi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/sua-loi/): Lỗi gặp phải, nguyên nhân gốc rễ, lệnh tối thiểu tái hiện (Minimal Repro), cách khắc phục, checklist phòng ngừa tái diễn.
    - [`hoc-hoi/`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/hoc-hoi/): Kiến thức mới tìm hiểu, thư viện, mẹo hay, ý tưởng thử nghiệm.

### 2. Kỷ Luật Xử Lý & Đúc Kết Lỗi (Kế thừa từ `mattpocock-skills/diagnosing-bugs`)
- **Vòng lặp phản hồi chặt (Tight Feedback Loop):** Khi ghi chép hoặc phân tích lỗi, bắt buộc xác định **câu lệnh hoặc kịch bản tối thiểu tái hiện lỗi (Minimal Reproducible Command)**.
- **Xác định Root Cause thay vì đoán mò:** Phân biệt rõ ràng giữa "Hiện tượng nhìn thấy" và "Nguyên nhân gốc rễ bên trong".
- **Biện pháp phòng ngừa (Regression prevention):** Luôn có mục checklist hoặc rào chắn (linter, test, convention) để ngăn lỗi lặp lại.

### 3. Cơ Chế Tự Động Ghi Nhận & Lưu Trữ (Auto-Capture Protocol)
- **Chủ động đúc kết:** Trong suốt quá trình trò chuyện/làm việc, khi người dùng chia sẻ một kinh nghiệm, kể về một lỗi đã xử lý xong, hoặc bàn luận về một công nghệ mới, AI có trách nhiệm:
  1. **Đề xuất lưu trữ tức thì:** Tóm tắt nhanh nội dung theo khuôn mẫu chuẩn.
  2. **Tự động tạo file và link:** Tạo file markdown vào đúng thư mục (`kinh-nghiem/`, `sua-loi/`, hoặc `hoc-hoi/`), đặt tên file dạng `kebab-case.md` kèm mã định danh rõ ràng.
  3. **Tự động cập nhật 2 vị trí tra cứu:**
     - Cập nhật [`README.md`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/README.md) để đọc nhanh trong VS Code / Git.
     - Cập nhật cơ sở dữ liệu [`data.js`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/data.js) để người dùng mở [`index.html`](file:///E:/DevSpace/Main_Projects/C%E1%BA%A9m%20nang%20l%C3%A0m%20vi%E1%BB%87c/index.html) tra cứu trực quan trên trình duyệt (Search bar, lọc theo Tag, lọc theo chuyên mục).
  4. **Báo cáo rõ ràng:** Gửi link file vừa tạo và tóm tắt ngắn cho người dùng kiểm tra ngay lập tức.

### 4. Kỷ Luật Thao Tác & Biên Tập (Content & File Safety)
- **Target chuẩn xác khi edit:** Chuỗi target edit bắt buộc kèm 3-5 dòng ngữ cảnh bao quanh; cấm dùng target ngắn hoặc mơ hồ để tránh ghi đè nhầm nội dung kinh nghiệm.
- **An toàn Shell:** Ưu tiên tool file; không chạy inline shell chèn `${...}` / backtick tránh lỗi nuốt biến. Môi trường: Windows PowerShell (UTF-8).
- **Git Commit:** Tự động commit sau mỗi lần ghi nhận tri thức mới theo chuẩn Conventional Commits (`docs: add post-mortem on ...`, `docs: update handbook ...`).

### 5. Tuyệt Đối Bảo Mật (Zero Secret Leakage)
- **Cấm hardcode secrets:** CẤM ghi thông tin đăng nhập, token, mật khẩu, link tài liệu nội bộ bảo mật, thông tin khách hàng nhạy cảm (PII), API Key vào các file tài liệu hoặc file được Git track.
- **Kinh nghiệm ẩn danh hóa:** Khi lưu kinh nghiệm từ các dự án thực tế, luôn ẩn danh tên đối tác/khách hàng hoặc thông tin bảo mật kinh doanh trừ khi người dùng chủ động cho phép.
- **Soát commit:** Luôn kiểm tra `git diff` trước khi commit.

### 6. Tra Cứu Tri Thức Ngoài (`E:\DevSpace\Repo Github\`)
> **Chỉ mục tổng:** [`E:\DevSpace\Repo Github\REPOS_REGISTRY.json`](file:///E:/DevSpace/Repo%20Github/REPOS_REGISTRY.json). Tuyệt đối **KHÔNG copy repo vào dự án**, đọc trực tiếp theo đường dẫn:

| Mục tiêu | Repo gốc (`E:\DevSpace\Repo Github\`) | File khóa cần đọc |
| :--- | :--- | :--- |
| **Kỷ luật Debug & Root Cause** | [`mattpocock-skills`](file:///E:/DevSpace/Repo%20Github/mattpocock-skills) | `skills/engineering/diagnosing-bugs/SKILL.md` |
| **Ghi nhận quyết định kiến trúc (ADR)** | [`ecc`](file:///E:/DevSpace/Repo%20Github/ecc) | `skills/architecture-decision-records/SKILL.md` |
| **Chống văn phong AI, Viết súc tích** | [`humanizer`](file:///E:/DevSpace/Repo%20Github/humanizer) & [`hallmark`](file:///E:/DevSpace/Repo%20Github/hallmark) | `humanizer/SKILL.md`, `skills/hallmark/SKILL.md` |
| **Giao diện tra cứu & UX trực quan** | [`ui-ux-repo`](file:///E:/DevSpace/Repo%20Github/ui-ux-repo) | `REPO_OVERVIEW.md`, `skill/SKILL.md` |
| **Bảo mật & Rà soát thông tin** | [`security-audit-skill`](file:///E:/DevSpace/Repo%20Github/security-audit-skill) | `skills/security-audit/SKILL.md`, `VALIDATION-AND-REPORTING.md` |
