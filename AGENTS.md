# AGENT RULES & OPERATIONAL PRINCIPLES (DevVault)

### 1. Tối Ưu Token & Cấm Chạy Mù (`ponytail` & `TokenEconomizer`)
- **Dừng & hỏi:** Gặp lỗi chưa rõ nguyên nhân, thiếu file/log F12, chưa rõ phạm vi, hoặc sửa cùng một lỗi thất bại **2 lần liên tiếp** -> **DỪNG**, báo nguyên nhân và hỏi người dùng. Cấm đoán mò.
- **Đọc có chọn lọc:** Tìm vị trí hàm/dòng trước rồi đọc đúng vùng cần sửa (`StartLine`/`EndLine`).
- **Code tối giản:** Viết đúng phần cần thiết, tránh boilerplate; không cắt giảm validation, xử lý lỗi hay bảo mật.

### 2. Định Tuyến Tác Vụ (Task Routing)
- **Nhóm 1 (Viết bài / Cập nhật chuyên đề):** Bắt buộc hỏi trước: *"Bạn muốn tôi tự viết luôn một bài hoàn chỉnh hay muốn cùng nhau thảo luận (hỏi - đáp từng câu vào file nháp rồi mới tổng hợp)?"*
  - *Co-authoring Q&A:* Tạo `scratch-draft.md` -> hỏi/đáp ngắn gọn, lưu nháp, cuối câu hỏi *"Bạn còn câu hỏi nào khác không?"* -> xong thì tổng hợp thành bài chuẩn, xóa nháp, chạy `node app/build-data.js`.
  - *Direct Drafting:* Tự lên dàn ý, viết bài hoàn chỉnh và lưu file.
  - *Tài liệu chuẩn bắt buộc đọc:* [`WRITING-GUIDE.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/WRITING-GUIDE.md), [`TEMPLATES.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TEMPLATES.md), [`TAGS-TAXONOMY.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TAGS-TAXONOMY.md) (2–5 tags, không tạo tag đồng nghĩa/viết hoa/có dấu).
- **Nhóm 2 (Web Reader, Script, Bugfix, Git):** Tập trung hiệu năng, chính xác, UI/UX hiện đại (Dark mode `#0b0f19`, responsive).

### 3. Đồng Bộ Hệ Thống & Bảo Mật
- **Đồng bộ sau khi sửa bài:** Cập nhật [`README.md`](file:///E:/DevSpace/Main_Projects/DevVault/README.md) -> chạy `node app/build-data.js` (cấm sửa tay [`data.js`](file:///E:/DevSpace/Main_Projects/DevVault/app/data.js)) -> xem trước qua `run-app.vbs` hoặc `node app/server.js` (`http://localhost:3000`). Chạy test bằng `node --test tests/*.test.js` (hoặc `cmd /c npm test` trên Windows PowerShell).
- **Zero Secret Leakage:** Cấm hardcode mật khẩu, token, API/Private key, link nội bộ nhạy cảm vào file Git track. Luôn chạy `git diff` trước khi commit.

### 4. Kỷ Luật Code, Kiểm Thử & Sửa Lỗi
- **Edit & Shell:** Target edit kèm 3–5 dòng ngữ cảnh; ưu tiên tool file, tránh inline shell chứa `${...}` / backtick (Windows PowerShell UTF-8).
- **Modern Web (`modern-web-guidance`):** Dùng `el.replaceChildren()`, `structuredClone()`, `toSorted()`/`toReversed()`. Khi nâng cấp UI/JS chạy `cmd /c "npx --yes modern-web-guidance@latest legacy-scan ."`.
- **Kiểm tra & Commit:** Chạy `node -c <file>` ngay sau khi sửa JS. Soát `git diff` theo `open-code-review`, đặt commit theo Conventional Commits (`fix:`, `feat:`, `refactor:`, `style:`, `docs:`).
- **Sửa lỗi:** *Fast-track* (CSS, text, icon, tài liệu rõ ràng) -> làm ngay. *Strict Protocol* (lỗi runtime/logic) -> 1. Thiếu chứng cứ thì hỏi ngay; 2. Nêu Root Cause; 3. Chỉ sửa khi được đồng ý.

### 5. Tra Cứu Tri Thức Ngoài (`E:\DevSpace\Repo Github\`)
> Chỉ mục: [`REPOS_REGISTRY.json`](file:///E:/DevSpace/Repo%20Github/REPOS_REGISTRY.json). **KHÔNG copy repo vào dự án.** **BẮT BUỘC** đọc đúng file hướng dẫn dưới đây trước khi thiết kế, viết code, làm UI/UX hoặc review/audit:

| Khi nào phải đọc | Repo | File hướng dẫn (`E:\DevSpace\Repo Github\...`) |
| :--- | :--- | :--- |
| Logic phức tạp, debug, TDD, thiết kế module | `mattpocock-skills` | `E:\DevSpace\Repo Github\mattpocock-skills\REPO_OVERVIEW.md`, `tdd\SKILL.md`, `diagnosing-bugs\SKILL.md`, `codebase-design\SKILL.md` |
| Dashboard, Data Table, UI/UX & responsive | `ui-ux-repo` | `E:\DevSpace\Repo Github\ui-ux-repo\REPO_OVERVIEW.md`, `skill\SKILL.md` |
| Giao diện, theme, audit thẩm mỹ | `hallmark`, `impeccable-repo` | `E:\DevSpace\Repo Github\hallmark\REPO_OVERVIEW.md`, `skills\hallmark\SKILL.md`, `E:\DevSpace\Repo Github\impeccable-repo\REPO_OVERVIEW.md` |
| Tối ưu CSS, Web APIs, hiệu năng trình duyệt | `modern-web-guidance` | `E:\DevSpace\Repo Github\modern-web-guidance\README.md` |
| Review code, git diff, chất lượng codebase | `open-code-review` | `E:\DevSpace\Repo Github\open-code-review\README.md`, `plugins\open-code-review\README.md` |
| Kiểm toán bảo mật (XSS, secrets, auth) | `security-audit-skill` | `E:\DevSpace\Repo Github\security-audit-skill\skills\security-audit\SKILL.md`, `VALIDATION-AND-REPORTING.md` |
| Viết bài, văn phong tự nhiên (chống AI slop) | `humanizer` | `E:\DevSpace\Repo Github\humanizer\REPO_OVERVIEW.md`, `SKILL.md` |
| Tối ưu độ gọn code, kiểm soát token | `ponytail`, `TokenEconomizer` | `E:\DevSpace\Repo Github\ponytail\README.md`, `E:\DevSpace\Repo Github\TokenEconomizer\README.md` |
