# AGENT RULES & OPERATIONAL PRINCIPLES (DevVault)

> [!CAUTION]
> ## QUY TẮC TỐI THƯỢNG (PRIORITY #0)
> **NẾU KHÔNG HIỂU RÕ HOẶC THIẾU NGỮ CẢNH: TUYỆT ĐỐI KHÔNG ĐOÁN MÒ, PHẢI DỪNG LẠI VÀ HỎI LẠI CHO CHẮC CHẮN!**
> 
> - Khi nhận yêu cầu tạo chuyên đề, sửa lỗi hay cập nhật tài liệu nhưng chưa rõ phạm vi, mã chủ đề hoặc ngữ cảnh: DỪNG LẠI HỎI NGAY, không tự ý đoán mò rồi tạo file sai vị trí.

---

### 1. Bản Chất Dự Án & Định Tuyến Tác Vụ (Task Routing Protocol)

DevVault là kho lưu trữ cá nhân gồm **Sổ tay chuyên đề thực chiến, Phân tích sự cố (Post-mortems), và Nghiên cứu công nghệ (TIL/R&D)** kèm Web Reader nội bộ.

Mọi tác vụ được phân định rõ ràng theo 2 nhóm ngữ cảnh:

#### ⚡ Nhóm 1: Khi Có Yêu Cầu Viết Bài Hoặc Cập Nhật Chuyên Đề
Khi người dùng yêu cầu: *viết bài mới, ghi chép chuyên đề, tìm hiểu kiến thức mới...*, AI **BẮT BUỘC THỰC HIỆN BƯỚC HỎI XÁC NHẬN CHẾ ĐỘ SOẠN THẢO TRƯỚC TIÊN**:

> [!IMPORTANT]
> **BƯỚC 1: HỎI XÁC NHẬN PHƯƠNG THỨC VIẾT BÀI (BẮT BUỘC ĐẶT LÊN ĐẦU)**  
> Ngay khi người dùng đề xuất muốn viết bài/nghiên cứu chủ đề mới, AI **tuyệt đối không tự tiện viết ngay** mà phải hỏi người dùng:  
> *"Bạn muốn tôi tự viết luôn một bài hoàn chỉnh hay muốn cùng nhau thảo luận (hỏi - đáp từng câu vào file nháp rồi mới tổng hợp)?"*
> 
> - **Chế độ 1 - Thảo luận & Hỏi đáp (Co-authoring Q&A):**  
>   1. Tạo một file nháp tạm `scratch-draft.md`.  
>   2. Người dùng hỏi $\rightarrow$ AI trả lời ngắn gọn, thực tế $\rightarrow$ Lưu nội dung vào file nháp $\rightarrow$ Cuối câu hỏi: *"Bạn còn câu hỏi nào khác không?"*.  
>   3. Lặp lại cho đến khi người dùng bảo *"Không"* (hoặc xác nhận xong).  
>   4. AI tiến hành tổng hợp toàn bộ tri thức từ file nháp thành bài viết chuẩn, xóa file nháp và chạy `build-data.js`.  
> - **Chế độ 2 - Tự viết nhanh (Direct Drafting):**  
>   AI chủ động lên dàn ý, viết bài hoàn chỉnh theo chuẩn và lưu file.

Sau khi xác định phương thức, AI **BẮT BUỘC ĐỌC VÀ TUÂN THỦ** bộ tài liệu chuẩn hóa:
1. 📖 **Quy chuẩn soạn thảo & Cấu trúc:** [`docs/standards/WRITING-GUIDE.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/WRITING-GUIDE.md)
   - Tiêu chuẩn hành văn Anti-AI Slop (tiêu đề súc tích, không quảng cáo, vào thẳng vấn đề).
   - Phân loại chuẩn 3 thư mục: `kinh-nghiem/` (`KN-xxx`), `sua-loi/` (`SL-xxx`), `hoc-hoi/` (`HH-xxx`).
   - Nguyên tắc gom bài (Topic Consolidation) - update in-place thay vì tạo vụn vặt.
2. 📋 **Khung mẫu bài viết chuẩn (Templates):** [`docs/standards/TEMPLATES.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TEMPLATES.md)
3. 🏷️ **Từ điển phân loại Tags chuẩn:** [`docs/standards/TAGS-TAXONOMY.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TAGS-TAXONOMY.md)
   - Bắt buộc đối soát bảng từ điển, gắn 2 - 5 tags theo công thức 3 lớp.
   - Cấm tạo tag đồng nghĩa, tag tự do, tag viết hoa hay có dấu.

#### 🛠️ Nhóm 2: Khi Làm Việc Khác (Phát Triển Web, Script, Bugfix, Git...)
- Tập trung vào tính chính xác, hiệu năng và trải nghiệm người dùng theo tiêu chuẩn UI/UX hiện đại (Dark mode `#0b0f19`, typography mạch lạc, responsive).
- Không bị ràng buộc bởi các quy tắc viết văn ở Nhóm 1.

---

### 2. Quy Trình Đồng Bộ Hệ Thống (System Synchronization Protocol)
Mỗi khi có cập nhật hoặc tạo mới chuyên đề/tài liệu:
1. **Mục lục tra cứu:** Cập nhật bảng tổng hợp trong [`README.md`](file:///E:/DevSpace/Main_Projects/DevVault/README.md).
2. **Đồng bộ tự động:** Chạy lệnh `node build-data.js` để tự động quét toàn bộ markdown sang [`data.js`](file:///E:/DevSpace/Main_Projects/DevVault/data.js) (tuyệt đối không sửa tay `data.js`).
3. **Khởi chạy xem trước:** Mở web reader qua `run-app.vbs` (chạy ngầm không cửa sổ đen) hoặc `node server.js` (`http://localhost:3000`).
4. **Lưu vết Git:** Commit thay đổi với thông điệp rõ ràng theo chuẩn Conventional Commits.

---

### 3. Kỷ Luật Thao Tác & An Toàn Dữ Liệu
- **Độ chính xác khi Edit:** Chuỗi target edit bắt buộc kèm 3-5 dòng ngữ cảnh bao quanh; tránh target mơ hồ làm mất dữ liệu.
- **An toàn Shell:** Môi trường Windows PowerShell (UTF-8). Ưu tiên tool file; không chạy inline shell chèn chuỗi phức tạp tránh nuốt biến.
- **Tuyệt đối bảo mật (Zero Secret Leakage):** CẤM ghi thông tin đăng nhập, token, mật khẩu, link tài liệu nội bộ nhạy cảm, API Key vào tài liệu hoặc file được Git track. Luôn kiểm tra `git diff` trước khi commit.
