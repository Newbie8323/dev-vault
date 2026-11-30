# [KN-005] Cách Sử Dụng Google Antigravity

- **Chủ đề:** AI
- **Ngày ghi:** 2026-11-30
- **Tags:** ai, ai-agent, prompt-thuc-te, kiem-soat-agent

---

### 1. Antigravity là gì?
Hiểu đơn giản, **Google Antigravity** là một trợ lý AI làm việc trực tiếp trên máy tính của bạn. Khác với việc chat thông thường (chỉ trả lời chữ), Antigravity có thể:
- Tự đọc và sửa file trong thư mục dự án của bạn.
- Tự chạy lệnh kiểm tra xem code/tài liệu có lỗi không.
- Tự mở trình duyệt Chrome để xem trang web hoặc bấm thao tác thay bạn.

| | Chatbot thường (Web) | Google Antigravity |
| :--- | :--- | :--- |
| **Cách làm** | Chỉ trả lời chữ, bạn tự copy dán | **Tự đọc & sửa file** trực tiếp trên máy |
| **Kiểm tra** | Không tự chạy được | **Tự chạy lệnh** & **tự mở Chrome** kiểm tra |
| **Nhớ luật** | Mỗi lần chat mới phải dặn lại | Tự đọc file `AGENTS.md` trong dự án |

---

### 2. File `AGENTS.md` là gì?
Hiểu đơn giản, **`AGENTS.md`** giống như **tờ giấy dặn dò** đặt ngay ở thư mục gốc của dự án. Mỗi lần bạn mở Antigravity lên làm việc, AI sẽ tự động đọc file này đầu tiên để biết mình được làm gì và không được làm gì.

Thay vì lần nào chat cũng phải nhắc lại từ đầu, bạn chỉ cần ghi sẵn vào `AGENTS.md`:
- **Quy tắc làm việc:** Ví dụ *"Không tự ý đoán mò khi gặp lỗi, thiếu thông tin thì phải hỏi lại"*.
- **Quy trình bắt buộc:** Ví dụ *"Sửa code xong phải chạy kiểm tra lại, viết bài xong phải cập nhật mục lục"*.
- **Bảo mật:** Ví dụ *"Tuyệt đối không lưu mật khẩu hay mã bí mật vào file"*.

> **Lưu ý độ dài:** `AGENTS.md` chỉ nên dài **40 – 80 dòng** (tối đa ~120 dòng). Chỉ ghi luật cốt lõi và đường dẫn tới tài liệu chi tiết để AI không bị "loãng" và đỡ tốn lượt.

---

### 3. Các lệnh tắt (`/`) hữu ích nhất
Trong khung chat, bạn chỉ cần gõ dấu `/` là sẽ thấy các lệnh gợi ý. Dưới đây là những lệnh dễ dùng và thực tế nhất:

| Lệnh | Dùng khi nào? |
| :--- | :--- |
| `/plan` | Việc lớn hoặc phức tạp — bảo AI liệt kê từng bước cho bạn duyệt trước khi làm |
| `/browser` | Muốn AI tự mở Chrome kiểm tra giao diện hoặc thao tác trên web |
| `/compact` | Cuộc trò chuyện đã quá dài — giúp AI tóm tắt lại cho gọn, chạy nhanh hơn |
| `/schedule` | Muốn hẹn giờ hoặc lặp lại một việc tự động |
| `/learn` | Khi vừa giải quyết xong một lỗi khó, muốn AI ghi nhớ để lần sau không lặp lại |

---

### 4. Mẹo để AI làm đúng ý, không làm ẩu
- **Tạo file `AGENTS.md` (Giấy dặn dò):** Đặt ở thư mục gốc dự án để ghi sẵn các quy tắc (ví dụ: *"Không tự ý đoán mò khi gặp lỗi"*, *"Sửa xong phải kiểm tra lại"*). AI sẽ tự đọc file này mỗi lần làm việc.
- **Gắn thêm "tủ sách tham khảo" bên ngoài:** Thay vì nhồi mọi thứ vào `AGENTS.md`, bạn có thể trỏ đường dẫn tới thư mục chứa sẵn các bộ bí kíp (như `E:\DevSpace\Repo Github\`) để AI tự mở đúng hướng dẫn khi cần (làm giao diện đẹp, viết văn tự nhiên, kiểm tra bảo mật...).
- **Tiết kiệm lượt & giữ văn phong tự nhiên:** Dặn AI chỉ đọc đúng đoạn cần sửa (không đọc tràn lan), dừng lại hỏi nếu gặp lỗi khó, và viết câu chữ ngắn gọn, tự nhiên như người thật.
- **Gửi ảnh chụp màn hình khi có lỗi:** Nếu thấy giao diện bị lệch hoặc báo lỗi, cứ chụp ảnh dán thẳng vào khung chat, AI sẽ hiểu nhanh hơn nhiều so với việc mô tả bằng chữ.
- **Thấy AI làm sai hướng thì ngắt ngay:** Không cần đợi AI chạy hết, bạn có thể dừng và nhắc lại yêu cầu ngắn gọn hơn.
