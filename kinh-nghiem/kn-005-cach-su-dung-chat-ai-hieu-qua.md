# Cách Làm Việc & Điều Khiển AI Hiệu Quả

> **Mã:** `KN-005`  
> **Chủ đề:** AI  
> **Áp dụng:** Làm việc với Chat AI và Coding Agents (ChatGPT, Claude, Gemini, Cursor, Antigravity).  
> **Mục tiêu:** Nắm vững tư duy giao việc, phong cách điều hướng qua feedback, gửi ảnh màn hình và kiểm soát đầu ra.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** ai, cach-dung-ai, dieu-khien-ai, feedback-loop, screenshot, thuc-chien

---

## 1. Tư Duy Cốt Lõi: Xem AI Là "Cộng Sự Chuyên Cần", Không Phải "Nhà Tiên Tri"

Thực tế làm việc cho thấy: Bạn **không cần phải gõ một câu lệnh (Prompt) dài cả trang giấy** thì AI mới làm được việc. Cách người dùng thực chiến sử dụng AI hiệu quả luôn dựa trên 3 nguyên tắc:

- **AI biết nhiều công cụ nhưng không có ngữ cảnh thực tế của bạn:** Nó không biết bạn thích font chữ nào, quy tắc dự án ra sao trừ khi bạn chỉ ra hoặc có file quy chuẩn trước.
- **Làm việc theo vòng lặp (Feedback Loop):** Ra yêu cầu ngắn gọn $\rightarrow$ Xem kết quả $\rightarrow$ Bắt lỗi và yêu cầu chỉnh tiếp.
- **Thẳng thắn chê và chỉ rõ điểm sai:** Khi AI làm lệch ý, đừng ngần ngại nói thẳng *"Không phải kiểu này"*, *"Bỏ phần đó đi"*, *"Sửa lại theo cách X"*. AI học ngữ cảnh chỉnh sửa cực nhanh qua từng lượt phản hồi.

---

## 2. Các Kỹ Thuật Điều Khiển AI Thực Tế (Proven Workflows)

### 2.1. Đưa ra lựa chọn thay vì tự nghĩ giải pháp (Options & Decision-making)
Khi gặp một vấn đề chưa rõ hướng giải quyết, đừng ép bản thân phải nghĩ sẵn giải pháp. Hãy bảo AI liệt kê các lựa chọn:
> **Câu lệnh thực tế:** *"Vấn đề này xử lý thế nào? Cho tôi 2-3 phương án ưu và nhược điểm."*  
> Sau khi AI đưa ra cách 1 và cách 2, bạn chỉ cần chốt: *"Làm cách 1"* hoặc *"Bạn chọn đi, tôi tin bạn"*.

### 2.2. Giao tiếp bằng Ảnh chụp màn hình (Visual Feedback)
Mô tả giao diện bằng lời thường rất tốn thời gian và dễ hiểu lầm. Cách nhanh nhất là:
- **Chụp ảnh chỗ bị lỗi** (bị vỡ dòng, sai màu, lệch vị trí, icon xấu) và gửi thẳng vào khung chat.
- Kèm theo câu lệnh ngắn: *"Chỗ này bị lỗi, sửa lại giúp tôi"* hoặc *"Chỉnh lại giống ảnh này"*.
- AI thị giác (Multimodal) sẽ tự so sánh ảnh chụp với code hiện tại để tìm đúng file và dòng CSS/HTML cần sửa.

### 2.3. Điều khiển theo kiểu "Cắt tỉa" (Iterative Pruning)
Đừng cố bắt AI làm hoàn hảo 100% trong một lần trả lời:
1. **Lượt 1 - Dựng khung thô:** Yêu cầu AI tạo bài viết hoặc tính năng cơ bản.
2. **Lượt 2 - Cắt bỏ phần thừa:** Thấy phần nào dài dòng hoặc không đúng ý, bảo ngay: *"Xóa mục 005 đi"*, *"Bỏ đoạn giải thích dạo đầu"*.
3. **Lượt 3 - Nắn lại cách dùng từ:** *"Check lại nội dung và cách dùng từ, viết ngắn lại như người đi làm nói chuyện"*.

### 2.4. Đóng vai để kiểm tra chéo (Role-Playing Review)
Một trong những cách khai thác AI tốt nhất là bắt nó tự kiểm tra sản phẩm của chính nó hoặc của dự án:
> **Câu lệnh thực tế:** *"Đóng vai QA kiểm thử lại toàn bộ dự án"*, hoặc *"Đóng vai khách hàng khó tính đọc lại bài viết này xem có chỗ nào khó hiểu không"*.

---

## 3. Cách Dùng File Quy Chuẩn (AGENTS.md / Rules) Để Không Phải Nhắc Lại

Nếu mỗi lần mở chat bạn đều phải gõ lại *"Viết ngắn gọn, không dùng từ sáo rỗng, code phải theo chuẩn X"*, bạn sẽ rất mệt. Giải pháp là tạo sẵn một file luật tại thư mục gốc:

| Điều khoản trong File Luật | Tác dụng thực tế |
| :--- | :--- |
| **Quy định vai trò & văn phong** | AI tự động bỏ văn mẫu quảng cáo, vào thẳng vấn đề kỹ thuật. |
| **Quy định cấu trúc đặt tên (Naming)** | AI tự biết dùng tiền tố `KN-xxx`, tên file kebab-case, không đặt tên linh tinh. |
| **Quy định tự động kiểm tra (Pipeline)** | AI tự chạy lệnh build data và git status sau khi viết bài mà không cần nhắc. |

---

## 4. Những Bẫy Cần Tránh Khi Làm Việc Cùng AI

- ❌ **Im lặng khi AI làm sai:** Nếu thấy AI làm lệch hướng, phải ngắt ngay và chỉnh lại, đừng để AI tiếp tục sinh code trên nền tảng sai.
- ❌ **Giao phó các quyết định kinh doanh nhạy cảm:** AI có thể tính toán số liệu và đề xuất phương án, nhưng quyền duyệt chi phí quảng cáo hay rủi ro tiền bạc bắt buộc do con người quyết định.
- ❌ **Đưa thông tin bảo mật vào chat:** Luôn giữ nguyên tắc xóa API Key, mật khẩu, file `.env` trước khi gửi dữ liệu cho AI.

---

## 5. Checklist Vòng Lặp Làm Việc Chuẩn Với AI

- [ ] **Bước 1 - Giao việc:** Nêu mục tiêu ngắn gọn, có thể đưa ảnh hoặc file mẫu nếu có.
- [ ] **Bước 2 - Phản hồi (Feedback):** Thấy chỗ nào chưa ưng ý (dài dòng, sai màu, lệch layout) thì phản hồi trực diện.
- [ ] **Bước 3 - Kiểm thử chéo:** Yêu cầu AI đóng vai QA rà soát lại lỗi logic hoặc lỗi hiển thị.
- [ ] **Bước 4 - Tinh gọn:** Cắt bỏ các phần thừa, kiểm tra lại văn phong cho tự nhiên.
- [ ] **Bước 5 - Chốt & Lưu:** Xác nhận kết quả và lưu vết (commit Git hoặc cập nhật tài liệu).
