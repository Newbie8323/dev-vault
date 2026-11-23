# [KN-003] Chiến Lược Tối Ưu Google Ads Khi Không Thể Can Thiệp Website

> **Mã tài liệu:** KN-003  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Optimization without Web Access (Black-box Website)  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `no-web-access`, `conversion-tracking`, `call-ads`, `toi-uu-chien-dich`

---

## 1. Vấn đề thực tế (Context)

Một tình huống rất phổ biến trong thực tế khi chạy Google Ads:
- Làm cho đối tác/khách hàng hoặc công ty mẹ mà phòng IT/Dev từ chối hỗ trợ sửa web.
- Làm Affiliate / chạy link đại lý: Web của nhà phân phối, không có quyền admin.
- Website đóng khung, nền tảng cũ kỹ, không gắn được mã theo dõi chuyển đổi (Google Tag / GTM).

**Câu hỏi đặt ra:** *Khi không thể can thiệp website, có cần thay đổi bộ cột báo cáo và chiến lược tối ưu không?*

**Câu trả lời:** **CÓ, BẮT BUỘC PHẢI ĐIỀU CHỈNH.** Vì nếu vẫn dùng bộ chỉ số mặc định, bạn sẽ bị "mù số liệu" (Blind data) ở các cột `Conversions`, `Conv. rate`, và `Cost / conv.` (chúng sẽ luôn bằng 0 hoặc không chính xác).

---

## 2. Những chỉ số bị ảnh hưởng & Cách điều chỉnh cột

### 2.1. Các chỉ số bị "vô hiệu hóa" hoặc mất ý nghĩa
| Chỉ số bị ảnh hưởng | Lý do vô hiệu hóa | Nguy cơ nếu vẫn nhìn vào |
| :--- | :--- | :--- |
| **Conversions (Chuyển đổi trên web)** | Không gắn được mã đo Form / Đơn hàng / Cảm ơn | Nghĩ chiến dịch thất bại dù khách có thể vẫn tự gọi điện |
| **Cost / conv. (CPA)** | Luôn báo `0` hoặc không có số liệu | Không dùng được các cơ chế Smart Bidding (Target CPA, Maximize Conversions) |
| **Landing page experience** (trong Điểm chất lượng) | Không sửa được tốc độ tải trang, nội dung web | Điểm chất lượng có thể bị kẹt ở mức 4-6/10 |

### 2.2. Bộ cột mới cần ưu tiên thay thế

Khi không đo được chuyển đổi sâu trên web, bạn phải chuyển trọng tâm sang **Chất lượng truy cập đầu phễu (Traffic Quality)** và **Chuyển đổi ngoại vi (External/Google-hosted Conversions)**:

1. **Phone call conversions (Lượt gọi điện qua phần mở rộng hoặc Call-only ads):** Do Google trực tiếp đo, không cần chèn mã vào web.
2. **Search Terms (Cụm từ tìm kiếm thực tế):** Chỉ số sống còn để biết người dùng gõ từ gì trước khi bấm vào.
3. **CTR & CTR dự kiến:** Đánh giá độ chuẩn xác của thông điệp.
4. **Search Impr. share (Tỷ lệ hiển thị):** Kiểm soát độ phủ trên các từ khóa chất lượng cao.
5. **Avg. CPC & Cost:** Kiểm soát không để bị cắn tiền lãng phí.

---

## 3. Bảng thiết lập cột chuyên dụng: "No Web Access"

| STT | Tên cột | Mục đích theo dõi |
| :---: | :--- | :--- |
| **1** | **Campaign / Ad group** | Định danh chiến dịch / nhóm |
| **2** | **Budget & Cost** | Kiểm soát ngân sách chi tiêu |
| **3** | **Phone impressions & Phone calls** | Đo lường số cuộc gọi Google ghi nhận được (nếu chạy tiện ích gọi / chiến dịch cuộc gọi) |
| **4** | **Clicks & Impressions** | Lưu lượng truy cập gửi về link |
| **5** | **CTR** | Mức độ thu hút của quảng cáo |
| **6** | **Avg. CPC** | Chi phí cho mỗi lượt ghé thăm |
| **7** | **Search Impr. share** | Thị phần hiển thị trên từ khóa mục tiêu |
| **8** | **Search lost IS (rank)** | Kiểm tra có bị đối thủ đè giá thầu không |
| **9** | **Quality Score (Ad relevance + Expected CTR)** | Tập trung tối ưu 2 yếu tố này vì không sửa được yếu tố thứ 3 (Trải nghiệm trang đích) |

---

## 4. Các giải pháp lách & tối ưu thay thế (Workarounds)

### Giải pháp 1: Chuyển hướng hứng chuyển đổi sang kênh không cần sửa web
- **Chiến dịch chỉ tạo cuộc gọi (Call Ads / Call-only):** Khách bấm vào quảng cáo là điện thoại mở màn hình quay số gọi ngay, không cần qua website. Google tự đếm được cuộc gọi kéo dài bao nhiêu giây.
- **Tiện ích biểu mẫu khách hàng tiềm năng (Lead Form Assets):** Form điền thông tin mở ngay trên giao diện tìm kiếm của Google, thông tin khách gửi thẳng về tài khoản Google Ads / Google Sheets mà không cần thông qua website.
- **Tiện ích mở rộng cuộc gọi (Call Assets):** Hiển thị số điện thoại ngay dưới mẫu quảng cáo để khách bấm gọi thẳng.

### Giải pháp 2: Tối ưu chặt chẽ từ khóa để hạn chế tối đa click rác
Vì không đo được người vào web có mua hay không, bạn phải **siết chặt đầu vào**:
- **Bỏ đối sánh rộng (Broad Match):** Tuyệt đối không dùng Broad Match vì bạn không đo được từ nào ra chuyển đổi để máy học tối ưu.
- **Dùng đối sánh cụm từ ("Phrase Match") và chính xác ([Exact Match]):** Chỉ đón đúng khách có nhu cầu mua cao (High-intent keywords).
- **Phủ định liên tục (Negative Keywords Daily):** Mỗi ngày vào mục *Search Terms*, thấy từ nào có dấu hiệu hỏi cho vui, tìm việc, tìm tài liệu... phải phủ định ngay.

### Giải pháp 3: Lọc khách ngay từ mẫu quảng cáo (Pre-qualification Copywriting)
- Nếu web giá đắt: **Ghi thẳng giá hoặc mức giá tối thiểu vào tiêu đề quảng cáo** (Ví dụ: *"Dịch vụ X trọn gói từ 5.000.000đ"*). Người không đủ tiền sẽ không bấm vào $\rightarrow$ Đỡ tốn tiền click vô ích mà web không chốt được.
- Ghi rõ điều kiện phục vụ (Khu vực, B2B, số lượng tối thiểu...).

### Giải pháp 4: Chế độ đặt giá thầu (Bidding Strategy) phù hợp
- ❌ **Tránh:** `Maximize Conversions` (Tối đa hóa lượt chuyển đổi) hoặc `Target CPA` $\rightarrow$ Vì hệ thống không có dữ liệu chuyển đổi để học, thuật toán AI sẽ chạy loạn và cắn tiền lung tung.
-  **Nên dùng:** `Maximize Clicks` (Tối đa hóa số lượt nhấp có đặt Max CPC) hoặc `Manual CPC` (CPC thủ công) để bạn tự tay làm chủ giá thầu cho từng từ khóa cốt lõi.
