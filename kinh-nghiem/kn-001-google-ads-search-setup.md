# [KN-001] Thiết Lập Chiến Dịch Google Ads Search

- **Chủ đề:** Google Ads
- **Ngày ghi:** 2026-11-26
- **Tags:** google-ads, optimization, metrics, cpc
- **Nguồn:** [Google Ads Tutorial 2026 - How To Run Google Ads for Beginners (Metics Media)](https://www.youtube.com/watch?v=QufRFAXJlOI)

---

### 1. Bản Chất & Mục Tiêu
Quy trình thiết lập tài khoản và chiến dịch tìm kiếm (Search Campaign) trên Google Ads từ con số 0, tập trung kiểm soát giá thầu, vị trí hiển thị và loại bỏ các thiết lập tự động gây thất thoát ngân sách.

- **Đối tượng áp dụng:** Người mới triển khai, chủ doanh nghiệp nhỏ hoặc marketer tự vận hành chiến dịch tìm kiếm khách hàng tiềm năng / bán hàng trực tiếp.

---

### 2. Tổng Quan & Thiết Lập Tài Khoản (`00:56 – 05:14`)
- **Phân biệt hiển thị:** Kết quả trả phí (Google Ads) xuất hiện ở top đầu kèm nhãn *Sponsored*; kết quả tự nhiên (SEO) nằm bên dưới.
- **Thông số gốc (không thể đổi sau khi tạo):** Vùng thanh toán, múi giờ, đơn vị tiền tệ. Cần kiểm tra kỹ trước khi xác nhận.
- **Thanh toán:** Thêm phương thức thanh toán hợp lệ ngay ở bước khởi tạo.
- **Quy tắc kiểm soát:** Tắt toàn bộ gợi ý hướng dẫn tự động từ chuyên gia Google để giữ quyền quyết định cấu hình.

---

### 3. Cấu Trúc Hệ Thống & Thiết Lập Chiến Dịch (`05:14 – 12:43`)

#### A. Mô Hình Phân Cấp
```text
Tài khoản (Account)
 └─ Chiến dịch (Campaign): Ngân sách, Vị trí, Ngôn ngữ, Chiến lược giá thầu
     └─ Nhóm quảng cáo (Ad Group): Nhóm chủ đề hẹp
         └─ Từ khóa & Mẫu quảng cáo (Keywords & Ads)
```

#### B. Cấu Hình Bắt Buộc Khi Tạo Chiến Dịch Mới
| Hạng mục | Thiết lập khuyến nghị | Lý do kỹ thuật |
| :--- | :--- | :--- |
| **Mục tiêu chiến dịch** | Tạo chiến dịch không có mục tiêu hướng dẫn | Mở khóa toàn bộ tùy chọn cấu hình, không bị Google bó buộc. |
| **Chiến lược giá thầu** | Số lượt nhấp tối đa (`Maximize Clicks`) + đặt **Max CPC** | Khống chế trần giá mỗi click, tránh bị thuật toán đẩy giá cao khi chưa có dữ liệu chuyển đổi. |
| **Vị trí địa lý** | Chọn **Sự hiện diện (Presence)** | Chỉ nhắm người thực sự đang ở khu vực mục tiêu; loại bỏ nhóm chỉ "quan tâm" từ xa. |
| **Mạng lưới mở rộng** | Tắt Search Partners & Display Network | Tránh phân tán ngân sách sang các trang đối tác hoặc hiển thị kém chất lượng trong giai đoạn đầu. |

---

### 4. Checklist Triển Khai & Kiểm Chứng
- [ ] Xác nhận đúng múi giờ và tiền tệ trước khi bấm tạo tài khoản.
- [ ] Chọn `Maximize Clicks` và đặt giới hạn `Max CPC` phù hợp biên lợi nhuận.
- [ ] Chuyển mục tiêu vị trí sang **Presence** (Sự hiện diện).
- [ ] Tắt mạng đối tác tìm kiếm và mạng hiển thị khi chạy Search thuần.
- [ ] Kiểm tra lại báo cáo cụm từ tìm kiếm (`Search Terms`) sau 48–72 giờ chạy đầu tiên để lọc từ khóa phủ định.
