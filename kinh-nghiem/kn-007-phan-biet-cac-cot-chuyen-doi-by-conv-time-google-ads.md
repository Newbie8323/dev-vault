# [KN-007] Phân Biệt Các Cột Chuyển Đổi Trên Google Ads (Đặc Biệt: By Conv. Time)

> **Mã tài liệu:** KN-007  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Conversion Columns & Conversion Lag (By Click Time vs By Conversion Time)  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `conversions`, `by-conv-time`, `all-conversions`, `conversion-lag`, `kinh-nghiem`

---

## 1. Sự khác biệt cốt lõi nhất: `Conversions` vs `Conversions (by conv. time)`

Đây là điểm gây hiểu lầm và tranh cãi nhiều nhất giữa người chạy quảng cáo và bộ phận kế toán/bán hàng:

| Đặc điểm | `Lượt chuyển đổi` (Mặc định - By Click Time) | `Conversions (by conv. time)` (Theo thời gian chuyển đổi) |
| :--- | :--- | :--- |
| **Bản chất ghi nhận** | Ghi nhận chuyển đổi **về ngày mà khách hàng bấm vào quảng cáo** (Click date). | Ghi nhận chuyển đổi **vào đúng ngày khách hàng thực hiện hành vi** (Conversion date). |
| **Số liệu quá khứ có thay đổi không?** | **CÓ THAY ĐỔI (Bị hồi tố).** Hôm nay khách mua, Google sẽ quay lại cộng số chuyển đổi vào ngày khách click (có thể là 5 ngày trước). | **KHÔNG THAY ĐỔI.** Ngày nào phát sinh đơn thì tính cố định vào ngày đó. |
| **Mục đích sử dụng chính** | **Đánh giá hiệu quả quảng cáo & Tối ưu:** Biết chính xác click nào, từ khóa nào, mẫu tin nào đã kích thích người dùng mua hàng. Thuật toán Smart Bidding dùng chỉ số này để học. | **Đối soát kế toán / CRM:** Khớp số lượng đơn phát sinh hôm nay trên Google Ads với số đơn CRM/kế toán chốt được trong ngày hôm nay. |

### Ví dụ thực tế dễ hiểu:
- **Thứ Hai (Ngày 1):** Khách hàng bấm vào quảng cáo của bạn (Google tính 1 Click, tốn 50.000đ). Khách xem xong rồi tắt máy.
- **Thứ Sáu (Ngày 5):** Khách quay lại web (hoặc được sale chốt qua điện thoại) và mua hàng thành công.
- **Kết quả hiển thị trên báo cáo:**
  - Nếu xem cột **`Lượt chuyển đổi (Mặc định)`**: Số 1 chuyển đổi sẽ được **cộng vào Thứ Hai**. Lúc này Thứ Hai báo cáo: 1 click, 1 chuyển đổi, CPA = 50.000đ.
  - Nếu xem cột **`Conversions (by conv. time)`**: Số 1 chuyển đổi sẽ được **cộng vào Thứ Sáu**. Thứ Hai chỉ có 1 click và 0 chuyển đổi; Thứ Sáu có 0 click nhưng lại có 1 chuyển đổi!

---

## 2. Phân loại 4 tầng chỉ số trong bức ảnh chụp

Trong bảng tùy chỉnh cột của Google Ads (như ảnh), các chỉ số được chia làm 4 nhóm lớn:

```mermaid
flowchart TD
    A["Gốc: Lượt chuyển đổi (Chính)"] --> B["Nhóm 1: By Click Time (Mặc định)"]
    A --> C["Nhóm 2: By Conversion Time (Theo ngày chốt)"]
    D["Phụ: Tất cả lượt chuyển đổi (All Conv)"] --> E["Nhóm 3: All Conv (By Click Time)"]
    D --> F["Nhóm 4: All Conv (By Conversion Time)"]
```

### Nhóm 1: Nhóm cơ bản mặc định (Hàng 1) - By Click Time
- **Lượt chuyển đổi (Conversions):** Chỉ đếm những hành động được đặt là **Mục tiêu chính (Primary Action)** (Ví dụ: Đặt hàng, Gửi form, Gọi điện).
- **Chi phí / ch.đổi (Cost / conv. - CPA):** `Tổng tiền / Lượt chuyển đổi chính`.
- **Tỷ lệ chuyển đổi (Conv. rate):** `Lượt chuyển đổi / Lượt click`.
- **Giá trị lượt chuyển đổi (Conv. value):** Tổng tiền doanh thu từ các chuyển đổi chính.

### Nhóm 2: Nhóm theo thời gian chuyển đổi (Hàng 3) - By Conv. Time
- **Conversions (by conv. time):** Số chuyển đổi chính tính theo ngày khách hoàn tất hành vi.
- **Conv. value (by conv. time):** Doanh thu tính theo ngày hoàn tất giao dịch.
- **Value / conv. (by conv. time):** Giá trị trung bình mỗi đơn tính theo ngày giao dịch.
> **Khi nào dùng:** Dùng khi cần xuất dữ liệu để nộp báo cáo đối soát ngày cho sếp hoặc kế toán để giải thích vì sao hôm nay hệ thống CRM có 10 đơn mà Google Ads cột mặc định lại không hiện đủ 10 đơn.

### Nhóm 3: Tất cả lượt chuyển đổi (All conversions - Hàng 4)
- **Tất cả lượt chuyển đổi (All conv.):** Bao gồm **CẢ mục tiêu chính (Primary) VÀ mục tiêu phụ (Secondary)** (như: xem 3 trang, bấm vào nút phụ, lượt chuyển đổi qua nhiều thiết bị).
- **Chi phí / tất cả lượt chuyển đổi:** CPA tính gộp cả các hành động phụ.
> **Lưu ý:** Mục tiêu phụ không được Smart Bidding dùng để tối ưu, chỉ mang tính chất tham khảo hành vi phụ của khách.

### Nhóm 4: All conv. (by conv. time) (Hàng cuối)
- Là tổng hợp của cả mục tiêu chính + mục tiêu phụ tính theo ngày phát sinh hành vi thực tế.

---

## 3. Khuyến nghị thực chiến: Bạn nên tích chọn cột nào?

Nếu bạn đã có phần mềm ngoài đo lường hoặc đẩy dữ liệu về:
1. **Để tối ưu chiến dịch:** **CHỈ TÍCH** 3 ô ở Hàng 1 (`Lượt chuyển đổi`, `Chi phí / ch.đổi`, `Tỷ lệ chuyển đổi`). Đây là chuẩn mực tối ưu của Google Ads.
2. **Để đối soát số lượng theo ngày:** Tích thêm ô **`Conversions (by conv. time)`** ở Hàng 3 để xem số đơn phát sinh đúng trong ngày hôm đó mà không cần chờ tính lùi về ngày click.
3. **Các ô còn lại (Hàng 2 và Hàng 4, 5):** **BỎ HẾT** để bảng báo cáo không bị loãng và rối mắt.
