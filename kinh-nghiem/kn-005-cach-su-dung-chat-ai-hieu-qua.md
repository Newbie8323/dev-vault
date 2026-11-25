# Phương Pháp Phối Hợp & Kiểm Soát AI Trong Quy Trình Kỹ Thuật

> **Mã:** `KN-005`  
> **Chủ đề:** AI  
> **Áp dụng:** Tương tác với LLMs và Coding Agents (ChatGPT, Claude, Gemini, Cursor, Antigravity).  
> **Mục tiêu:** Chuẩn hóa quy trình giao việc, phân tích cơ chế nhân quả (Nguyên nhân - Kết quả) và kiểm soát rủi ro khi làm việc cùng AI.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** ai, quy-trinh, nguyen-nhan-ket-qua, feedback-loop, kiem-soat-agent, SOP

---

## 1. Bản Chất Kỹ Thuật Của Mô Hình LLM

Để khai thác tối đa hiệu năng của AI và tránh các kỳ vọng sai lệch, đội ngũ cần nắm rõ bản chất vận hành của các mô hình ngôn ngữ lớn (LLM):

| Đặc tính kỹ thuật | Cơ chế hoạt động | Hệ quả trong thực tế |
| :--- | :--- | :--- |
| **Dự đoán Token tiếp theo (Next Token Prediction)** | Mô hình tính toán xác suất từ tiếp theo dựa trên văn cảnh (Context Window) đã có. | AI không sở hữu "suy nghĩ độc lập". Chất lượng đầu ra phụ thuộc hoàn toàn vào cấu trúc dữ kiện đầu vào. |
| **Ảo giác thông tin (Hallucination)** | Khi dữ liệu thiếu hoặc bị nhiễu, mô hình tự bù đắp bằng các token có xác suất xuất hiện cao thay vì báo lỗi. | AI có thể bịa ra tham số, tên hàm hoặc điều khoản luật nghe rất hợp lý nhưng sai hoàn toàn về logic. |
| **Xu hướng tán đồng (Sycophancy)** | Mô hình được huấn luyện theo phản hồi con người (RLHF), có xu hướng thỏa hiệp với giả thiết của người hỏi. | Nếu người hỏi đưa ra tiền đề sai, AI có xu hướng tìm luận điểm để chứng minh tiền đề đó là đúng. |

---

## 2. Phân Tích Cơ Chế "Nguyên Nhân - Kết Quả" Trong Tương Tác AI

Hiệu quả làm việc với AI không phụ thuộc vào độ dài của câu lệnh, mà phụ thuộc vào việc kiểm soát các mối quan hệ Nhân - Quả trong luồng thông tin:

```
┌─────────────────────────┐       Tạo ra       ┌─────────────────────────┐
│     HÀNH VI ĐẦU VÀO     │ ─────────────────> │     KẾT QUẢ ĐẦU RA      │
│ (Prompt / Context / UI) │                    │ (Code / Data / Văn bản) │
└─────────────────────────┘                    └─────────────────────────┘
```

### 2.1. Về Ngữ cảnh & Dữ liệu (Context Management)
- **Nguyên nhân:** Cung cấp câu hỏi chung chung, không kèm bối cảnh dự án hoặc các ràng buộc kỹ thuật.  
  $\rightarrow$ **Kết quả:** AI sinh ra văn mẫu lý thuyết sáo rỗng (AI Slop), đưa ra giải pháp "chuẩn sách giáo khoa" nhưng không tương thích với codebase hiện tại.
- **Nguyên nhân:** Cung cấp thừa thãi file log hoặc mã nguồn không liên quan.  
  $\rightarrow$ **Kết quả:** Tràn bộ nhớ đệm (Context Window saturation), AI bị phân tâm (Distraction) và bỏ sót các ràng buộc quan trọng nhất.

### 2.2. Về Phương thức phản hồi (Feedback Loop)
- **Nguyên nhân:** Ra lệnh một lần và kỳ vọng kết quả hoàn hảo ngay lập tức.  
  $\rightarrow$ **Kết quả:** Tốn nhiều thời gian đọc lại một văn bản/đoạn code dài nhưng sai lệch hoàn toàn về định hướng.
- **Nguyên nhân:** Áp dụng mô hình "Cắt tỉa theo chu kỳ" (Iterative Pruning: Khung thô $\rightarrow$ Bắt lỗi $\rightarrow$ Tinh chỉnh).  
  $\rightarrow$ **Kết quả:** Tiết kiệm thời gian, định hướng thuật toán bám sát mục tiêu thực tế qua từng bước nhỏ.

### 2.3. Về Phương thức mô tả trực quan (Visual Context)
- **Nguyên nhân:** Dùng văn bản thuần túy để mô tả lỗi vị trí, căn lề, vỡ font hoặc lệch bố cục.  
  $\rightarrow$ **Kết quả:** Tốn từ ngữ nhưng AI vẫn suy luận sai vị trí CSS/DOM cần sửa.
- **Nguyên nhân:** Cung cấp ảnh chụp màn hình (Screenshot) khoanh vùng trực tiếp lỗi hiển thị.  
  $\rightarrow$ **Kết quả:** Mô hình thị giác đối soát điểm khác biệt giữa ảnh thực tế và cấu trúc mã nguồn, định vị chính xác selector cần cập nhật trong vài giây.

---

## 3. Các Phương Pháp Thực Thi Đã Được Chuẩn Hóa

### 3.1. Kỹ thuật "Lựa chọn phương án" (Option-based Decision)
Thay vì tự định hình toàn bộ giải pháp kỹ thuật, yêu cầu AI đề xuất các hướng giải quyết kèm phân tích đánh đổi (trade-offs):
- **Cấu trúc lệnh:** *"Đưa ra 2-3 phương án xử lý vấn đề [X], phân tích ưu/nhược điểm và chi phí thực thi của từng phương án."*
- **Ý nghĩa:** Giúp người phụ trách có góc nhìn toàn diện để đưa ra quyết định mà không mất thời gian nghiên cứu tài liệu từ đầu.

### 3.2. Đóng vai kiểm thử chéo (Role-Playing Audit)
Buộc mô hình tự phản biện và tìm lỗi trong chính sản phẩm do nó hoặc con người tạo ra:
- **Cấu trúc lệnh:** *"Đóng vai QA Engineer / Security Auditor. Rà soát đoạn mã / tài liệu này dưới góc độ lỗ hổng bảo mật, lỗi chia cho 0 và các trường hợp biên (Edge Cases)."*
- **Ý nghĩa:** Tách biệt vai trò "Phát triển" và "Kiểm thử", giảm thiểu điểm mù nhận thức (Cognitive Blindspots).

### 3.3. Sử dụng tệp quy chuẩn dự án (`AGENTS.md` / System Rules)
Thay vì nhắc lại các yêu cầu định dạng trong từng phiên làm việc, thiết lập một tệp quy chuẩn tại thư mục gốc:
- Quy định tiêu chuẩn đặt tên (Naming convention: kebab-case, tiền tố `KN-`, `SL-`).
- Quy định văn phong kỹ thuật (ngắn gọn, trực diện, không dùng từ ngữ quảng cáo).
- Quy định kịch bản kiểm thử tự động (chạy build script và git diff trước khi hoàn tất).

---

## 4. Quản Trị Rủi Ro & Các Điểm Cần Kiểm Soát Chặt Chẽ

Để đảm bảo an toàn hệ thống khi làm việc cùng các Coding Agents có quyền can thiệp filesystem và terminal:

| Khu vực rủi ro | Cơ chế phát sinh lỗi | Biện pháp kiểm soát bắt buộc |
| :--- | :--- | :--- |
| **Lệnh phá hủy (Destructive Actions)** | Gõ lệnh quá vắn tắt hoặc sai lỗi chính tả khi yêu cầu xóa file (`rm`), xóa bảng dữ liệu, reset Git (`git reset --hard`). AI có thể suy luận nhầm mục tiêu. | **Bắt buộc nêu tường minh đối tượng:** Không dùng đại từ mơ hồ (*"xóa cái đó đi"*). Phải ghi rõ tên file/bảng (*"Xóa file kn-005 cũ"*). |
| **Quyết định nghiệp vụ cốt lõi (Business Logic)** | Giao phó toàn bộ quyền quyết định (*"Bạn chọn đi"*) cho AI ở các phần tính toán tài chính, công thức P&L, tỷ lệ hoàn hủy hoặc bảo mật. AI sẽ chọn cách "dễ code nhất" thay vì "tối ưu nhất về kinh tế". | **Con người giữ quyền phê duyệt (Human-in-the-loop):** AI chỉ đóng vai trò phân tích dữ liệu và đề xuất; nhân sự phụ trách bắt buộc phải chốt tiêu chí và công thức. |
| **Rò rỉ dữ liệu (Secret Leakage)** | Vô tình dán API Key, token đăng nhập, file `.env` hoặc thông tin cá nhân khách hàng (PII) vào ngữ cảnh chat công cộng. | **Cơ chế ẩn danh hóa (Anonymization):** Thay thế dữ liệu thật bằng biến giả lập (`EXAMPLE_KEY`, `Khách A`) trước khi gửi. |
| **Tràn ngữ cảnh (Context Drift)** | Phiên làm việc kéo dài hơn 20 lượt trao đổi khiến AI tích tụ dữ liệu rác và dần quên các quy tắc cốt lõi đã dặn ở đầu phiên. | **Định kỳ nén ngữ cảnh:** Sử dụng lệnh `/compact` hoặc khởi tạo phiên chat mới cho từng đầu việc độc lập. |

---

## 5. Quy Trình Phối Hợp 5 Bước (SOP)

- [ ] **Bước 1 - Định hình:** Xác định mục tiêu rõ ràng, cung cấp đúng và đủ tài liệu/ảnh chụp liên quan.
- [ ] **Bước 2 - Thực thi ban đầu:** Để AI triển khai khung sườn thô, không cầu toàn ngay từ lượt đầu.
- [ ] **Bước 3 - Cắt tỉa & Điều chỉnh:** Loại bỏ các phần không phù hợp, nắn chỉnh logic và văn phong bám sát thực tế.
- [ ] **Bước 4 - Kiểm chứng (Sanity Check):** Rà soát `git diff`, kiểm tra các trường hợp biên và chạy thử nghiệm cục bộ.
- [ ] **Bước 5 - Đóng gói & Lưu trữ:** Cập nhật tài liệu quy trình, build dữ liệu đồng bộ và commit phiên bản.
