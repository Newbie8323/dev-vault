# [KN-004] Cài Đặt Agent Khi Làm Việc Với AI

- **Chủ đề:** AI
- **Ngày ghi:** 2026-11-27
- **Tags:** ai, ai-agent, kiem-soat-agent, sop

---

### 1. Bối cảnh & Động lực (Context)
Khi dùng AI để hỗ trợ viết code hoặc làm tài liệu, nếu không đặt sẵn quy tắc trong file `AGENTS.md`, AI rất dễ tự đoán khi thiếu thông tin, dùng kiến thức cũ, đọc tràn lan gây tốn token hoặc sửa nhầm sang phần khác.

Một file `AGENTS.md` đặt ở thư mục gốc dự án (hoặc chia lồng 2 tầng nếu quản lý nhiều dự án) sẽ giúp AI nắm rõ luật chơi ngay từ đầu phiên làm việc.

---

### 2. Các yêu cầu cần có của một file `AGENTS.md`

- [ ] **1. Tiết kiệm Token & Tối ưu ngữ cảnh**
  - **Tìm đúng chỗ rồi mới đọc:** Bảo AI tìm tên hàm hoặc từ khóa trước, thấy đúng dòng cần sửa thì chỉ đọc đoạn đó, không đọc cả file dài.
  - **Gom việc làm cùng lúc:** Nếu cần đọc hoặc sửa nhiều file không phụ thuộc nhau, gom làm trong một lượt để đỡ tốn lượt hỏi đáp.
  - **Bỏ qua thư mục rác:** Khi tìm kiếm, luôn loại trừ các thư mục nặng như `node_modules`, `.venv`, `.git` để AI không bị quá tải.
  - **Giữ `AGENTS.md` thật gọn:** Chỉ ghi quy tắc cốt lõi vào `AGENTS.md`. Các hướng dẫn dài (như mẫu bài viết, bảng từ khóa...) nên tách ra file riêng rồi gắn link để AI mở xem khi cần.

- [ ] **2. Không rõ thì phải hỏi (Zero Guesswork)**
  - Nếu yêu cầu chưa rõ hoặc chưa biết sửa ở đâu, AI phải dừng lại hỏi, tuyệt đối không tự đoán.
  - Khi hỏi lại, AI cần nêu rõ chỗ nào chưa chắc và gợi ý sẵn 2-3 lựa chọn để chốt nhanh.
  - Nếu workspace có nhiều dự án, cần ghi rõ tên các dự án chính để AI không sửa nhầm thư mục này sang thư mục khác.

- [ ] **3. Phân loại công việc & Kiểm chứng trước khi xong**
  - **Phân loại công việc:** Quy định rõ việc nào cần hỏi trước khi làm (ví dụ: viết bài mới thì hỏi dàn ý trước), việc nào làm luôn (ví dụ: sửa lỗi nhỏ).
  - **Kiểm tra phiên bản trước khi code:** Nhắc AI xem file cấu hình (như `package.json`) để biết đúng phiên bản thư viện trước khi viết code.
  - **Chạy kiểm tra trước khi báo xong:** Ghi rõ các lệnh cần chạy sau khi sửa (như `lint`, `typecheck`, `test`, hoặc script build dữ liệu).

- [ ] **4. Giữ an toàn cho code và dữ liệu**
  - **Sửa file cẩn thận:** Khi sửa một đoạn code, cần giữ lại vài dòng xung quanh để đối chiếu, tránh sửa nhầm chỗ.
  - **Không lộ thông tin mật:** Cấm AI ghi mật khẩu, API key, token hay đường dẫn nội bộ nhạy cảm vào các file đưa lên Git. Luôn kiểm tra lại thay đổi trước khi lưu.

---

### 3. Lưu ý hay gặp (Pitfalls & Pro-tips)
- ⚠️ **Lỗi hay gặp & Cách xử lý:**
  - **Viết `AGENTS.md` quá dài:** Nhồi nhét nhiều hướng dẫn chi tiết khiến AI tốn token đọc lại ở mỗi phiên mới và dễ bỏ sót quy tắc.
    - *Cách xử lý:* Chỉ giữ quy tắc cốt lõi trong `AGENTS.md`, tách các hướng dẫn dài (mẫu bài, bảng tra cứu...) sang file riêng rồi gắn link.
  - **Không cấm đoán mò:** Thiếu yêu cầu bắt buộc hỏi lại khi chưa rõ, dẫn đến AI tự suy diễn và sửa nhầm file hoặc nhầm dự án.
    - *Cách xử lý:* Đặt câu *"Nếu chưa rõ hoặc thiếu ngữ cảnh, bắt buộc dừng lại hỏi, tuyệt đối không tự đoán"* ngay đầu file.
  - **Không chặn thư mục rác khi tìm kiếm:** Để AI quét cả `node_modules` hoặc `.venv`, làm tràn ngữ cảnh và chậm phản hồi.
    - *Cách xử lý:* Quy định rõ các thư mục cần bỏ qua khi tìm kiếm và yêu cầu tìm đúng dòng trước khi đọc file.
  - **Không ghi lệnh kiểm tra:** AI sửa xong sẽ tự tin báo thành công dù code vẫn còn lỗi.
    - *Cách xử lý:* Liệt kê sẵn các lệnh bắt buộc phải chạy (`lint`, `typecheck`, `test`, script build...) trước khi AI được phép báo xong.
- 💡 **Mẹo nhỏ:**
  - Dùng khung cảnh báo (`> [!CAUTION]`, `> [!IMPORTANT]`) cho các quy tắc bắt buộc để AI dễ chú ý hơn.
  - Định kỳ dọn gọn lại file `AGENTS.md`, cái gì ít dùng thì tách sang file phụ.
