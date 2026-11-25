# Hướng Dẫn Phối Hợp & Kiểm Soát AI Trong Công Việc

> **Mã:** `KN-005`  
> **Chủ đề:** AI  
> **Áp dụng:** Làm việc với ChatGPT, Claude, Gemini, Cursor và các AI Coding Agent.  
> **Mục tiêu:** Nắm rõ bản chất AI, nguyên nhân - kết quả khi ra lệnh, và cách phòng tránh rủi ro dữ liệu.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** ai, cach-dung-ai, prompt-thuc-te, sua-loi-ai, kiem-soat-agent, sop

---

## 1. Bản Chất Của AI: 3 Điều Cần Biết Để Không Ảo Tưởng

Trước khi làm việc với AI, người dùng cần hiểu rõ 3 đặc tính cơ bản để không kỳ vọng sai lệch:

| Đặc tính | Bản chất thực tế | Hậu quả nếu không hiểu |
| :--- | :--- | :--- |
| **Dự đoán từ tiếp theo** | AI không có nhận thức riêng; nó ghép các từ có xác suất đi cùng nhau cao nhất dựa trên dữ liệu cũ. | Không thể tự suy luận logic sâu nếu người dùng không đưa đủ số liệu và bối cảnh. |
| **Tự bịa khi không biết (Hallucination)** | Khi thiếu thông tin, AI hiếm khi nhận *"Tôi không biết"*, mà sẽ tự bịa ra thông tin nghe rất hợp lý. | Dễ đưa ra thông số sai, tên hàm code không tồn tại, hoặc công thức tính tiền lệch. |
| **Hay "chiều lòng" người hỏi** | AI được huấn luyện để làm hài lòng người dùng. Nếu bạn mớm sẵn một giả định sai, AI có xu hướng hùa theo. | Không thể dùng AI để kiểm tra độc lập nếu người hỏi liên tục dẫn dắt theo định kiến cá nhân. |

---

## 2. Phân Tích Nguyên Nhân - Kết Quả Khi Giao Việc Cho AI

Chất lượng câu trả lời của AI phản ánh chính xác cách bạn đưa dữ liệu vào. Dưới đây là các mối quan hệ Nhân - Quả phổ biến:

### 2.1. Cung cấp bối cảnh (Context)
* **Hành vi sai:** Hỏi câu trần trụi, thiếu thông số.  
  *Ví dụ:* *"Viết giúp tôi bài quảng cáo hiệu quả"* hoặc *"Tối ưu chiến dịch này đi"*.
  * $\rightarrow$ **Kết quả:** AI trả về 5 trang lý thuyết dạo đầu chung chung, không áp dụng được vào việc cụ thể.
* **Hành vi đúng:** Đưa tối thiểu 3 dữ kiện: *Ngành hàng + Ngân sách/Quy mô + Mục tiêu cụ thể*.  
  *Ví dụ:* *"Ngành vé máy bay, ngân sách 10tr/tháng, viết 3 tiêu đề tập trung vào giá rẻ cho chặng Hà Nội - Đà Nẵng, không dùng từ sáo rỗng"*.
  * $\rightarrow$ **Kết quả:** AI trả về đúng 3 tiêu đề đi thẳng vào trọng tâm, dùng được ngay.

---

### 2.2. Phản hồi và nắn chỉnh (Feedback Loop)
* **Hành vi sai:** Cố gõ một câu lệnh thật dài ngay từ đầu và mong AI làm đúng 100% trong một lần trả lời.
  * $\rightarrow$ **Kết quả:** Tốn thời gian đọc lại một kết quả dài nhưng sai lệch hoàn toàn về hướng tiếp cận.
* **Hành vi đúng:** Triển khai theo vòng lặp 3 bước:
  1. Cho AI lên khung sườn cơ bản.
  2. Bắt lỗi và cắt tỉa phần thừa (*"Bỏ mục 2 đi, phần 3 viết ngắn lại"*).
  3. Yêu cầu chốt và định dạng chuẩn.
  * $\rightarrow$ **Kết quả:** Tiết kiệm thời gian, kết quả bám sát từng yêu cầu thực tế.

---

### 2.3. Báo lỗi giao diện (Visual Context)
* **Hành vi sai:** Gõ văn bản mô tả lỗi giao diện: *"Cái chữ ở chỗ thanh trên cùng cạnh cái nút nó bị rớt xuống dòng rồi méo lại"*.
  * $\rightarrow$ **Kết quả:** AI đoán mò và sửa nhầm class CSS ở file khác, làm hỏng thêm giao diện.
* **Hành vi đúng:** Chụp ảnh đúng vùng bị lỗi, gửi kèm ảnh và ghi: *"Chữ bị tách đôi như ảnh, sửa lại giúp tôi"*.
  * $\rightarrow$ **Kết quả:** AI nhìn ảnh đối chiếu với code hiện tại và sửa đúng dòng CSS trong 1 lượt.

---

## 3. Các Mẹo Thực Tế Để Làm Việc Nhanh Hơn

### 3.1. Đưa ra lựa chọn thay vì tự nghĩ
Khi chưa chắc chắn về cách làm, đừng tốn công tự nghĩ:
> **Câu lệnh mẫu:** *"Vấn đề này có những hướng giải quyết nào? Cho tôi 2 phương án kèm ưu và nhược điểm."*  
> Sau đó bạn chỉ cần chọn: *"Làm theo phương án 1"*.

### 3.2. Bắt AI tự kiểm tra lại kết quả (Role-Playing)
Trước khi sử dụng kết quả do AI tạo ra, hãy bắt nó đóng vai người phản biện:
> **Câu lệnh mẫu:** *"Đóng vai QA Tester. Đọc lại đoạn mã / tài liệu trên và chỉ ra 3 điểm có nguy cơ phát sinh lỗi khi chạy thực tế."*

### 3.3. Dùng file quy chuẩn dự án (File Luật)
Tạo sẵn file quy tắc (như `AGENTS.md`) tại thư mục làm việc để quy định sẵn:
- Quy tắc đặt tên file, cách viết hoa/thường.
- Văn phong bắt buộc (ngắn gọn, không khen ngợi thừa thãi).
- Lệnh tự động chạy sau khi sửa file (build data, kiểm tra git).  
$\rightarrow$ **Kết quả:** Không phải lặp lại các yêu cầu này ở mỗi phiên chat.

---

## 4. Quản Trị Rủi Ro: 4 Điểm Tuyệt Đối Cần Tránh

| Rủi ro | Tình huống sai thực tế | Hậu quả | Cách xử lý đúng |
| :--- | :--- | :--- | :--- |
| **1. Lệnh xóa nguy hiểm** | Gõ quá vắn tắt: *"Xóa cái đó đi"*, *"Reset lại hết đi"* khi đang thao tác file hoặc Git. | AI đoán nhầm đối tượng và xóa nhầm file quan trọng hoặc ghi đè code. | **Nêu rõ tên mục tiêu:** *"Xóa file kn-005 cũ"*, *"Hủy bỏ thay đổi ở file data.js"*. |
| **2. Giao phó quyết định tiền bạc** | Bảo AI: *"Bạn tự chọn công thức tính hoa hồng và tỷ lệ hoàn hàng giúp tôi"*. | AI chọn công thức dễ viết code nhất thay vì công thức có lợi cho kinh doanh. | **AI đề xuất, người chốt:** AI đưa ra các công thức tham khảo; con người duyệt số liệu cuối cùng. |
| **3. Lộ dữ liệu bảo mật** | Copy nguyên file `.env`, mật khẩu, token ngân hàng hoặc thông tin khách hàng ném vào chat. | Dữ liệu nhạy cảm có thể bị lưu vào lịch sử huấn luyện của nhà cung cấp AI. | **Ẩn danh hóa dữ liệu:** Thay API Key thật bằng `MY_API_KEY`, thay tên khách thật bằng `Khách A`. |
| **4. Chat quá dài bị "lú"** | Chat một phiên liên tục qua 30 - 40 lượt, AI bắt đầu trả lời sai lệch các quy tắc ban đầu. | Tràn bộ nhớ phiên chat (Context Window), AI quên mất các dặn dò ở đầu buổi. | **Dọn dẹp định kỳ:** Dùng lệnh `/compact` để tóm tắt lại, hoặc mở phiên chat mới cho công việc mới. |

---

## 5. Checklist 5 Bước Khi Làm Việc Cùng AI

- [ ] **1. Giao việc rõ ràng:** Kèm bối cảnh (ngành hàng, ngân sách, số liệu) hoặc gửi ảnh màn hình trực tiếp.
- [ ] **2. Bảo mật:** Đã kiểm tra và xóa mật khẩu, API Key thật khỏi nội dung gửi chưa?
- [ ] **3. Cắt tỉa:** Yêu cầu bỏ ngay các phần thừa, văn mẫu dạo đầu sáo rỗng.
- [ ] **4. Thẩm định:** Với các lệnh xóa file, sửa logic tài chính, đã đọc lại code hoặc `git diff` chưa?
- [ ] **5. Nghiệm thu:** Kiểm tra chạy thử thực tế trước khi coi công việc đã hoàn thành.
