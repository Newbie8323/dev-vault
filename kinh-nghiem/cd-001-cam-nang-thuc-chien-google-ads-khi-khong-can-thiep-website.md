# Cẩm Nang Thực Chiến Google Ads: Quản Trị, Đo Lường & Báo Cáo Khi Không Thể Can Thiệp Website

> **Chuyên đề:** Google Ads / Tracking & Reporting / Black-box Landing Page  
> **Mã tài liệu:** `CD-001` (Chuyên Đề 01)  
> **Đối tượng & Ngữ cảnh:** Dành cho người chạy Google Ads (Search/PMax/Display) trong các dự án Affiliate, hệ thống đối tác hoặc website đóng kín:
> 1. Không có quyền sửa code, không gắn được Google Tag/GTM lên trang đích.
> 2. Đo lường chuyển đổi qua các kịch bản: **Không đo được gì**, **Đo bằng phần mềm thứ ba độc lập**, hoặc **Đo được và bắn ngược data về Google Ads (Import/Webhook)**.

---

## MỤC LỤC CHUYÊN ĐỀ
- [1. Bản Chất Vấn Đề & Tư Duy Vận Hành "Hộp Đen" (Black-Box)](#1-bản-chất-vấn-đề--tư-duy-vận-hành-hộp-đen-black-box)
- [2. Chiến Lược Đấu Thầu & Kiểm Soát Traffic Ngoại Vi](#2-chiến-lược-đấu-thầu--kiểm-soát-traffic-ngoại-vi)
- [3. Giải Mã Hệ Thống Đo Lường & Các Cột Chuyển Đổi Google Ads](#3-giải-mã-hệ-thống-đo-lường--các-cột-chuyển-đổi-google-ads)
- [4. Bảng Cột Tiêu Chuẩn Cho Từng Kịch Bản Đo Lường](#4-bảng-cột-tiêu-chuẩn-cho-từng-kịch-bản-đo-lường)
- [5. Hướng Dẫn Thiết Lập Cột Tùy Chỉnh (Custom Columns) Thực Chiến](#5-hướng-dẫn-thiết-lập-cột-tùy-chỉnh-custom-columns-thực-chiến)
- [6. Xử Lý Các Sự Cố Giao Diện & Thao Tác Thường Gặp](#6-xử-lý-các-sự-cố-giao-diện--thao-tác-thường-gặp)
- [7. Quy Trình 2 Phút Soát & Ra Quyết Định Tối Ưu Hàng Ngày](#7-quy-trình-2-phút-soát--ra-quyết-định-tối-ưu-hàng-ngày)

---

## 1. Bản Chất Vấn Đề & Tư Duy Vận Hành "Hộp Đen" (Black-Box)

Khi website là một "hộp đen" (không thể can thiệp):
- **Mất kiểm soát on-page:** Không thể cải thiện tốc độ tải trang, không sửa được vị trí nút CTA, không tối ưu được tỷ lệ thoát (Bounce Rate) trên web.
- **Mù dữ liệu mặc định:** Các chỉ số mặc định như `Lượt chuyển đổi`, `Tỷ lệ chuyển đổi`, `Chi phí / lượt chuyển đổi (CPA)` trên Google Ads sẽ bằng **0** hoặc trống rỗng nếu không có luồng dữ liệu bù đắp.
- **Thuật toán máy học (Smart Bidding) bị tê liệt:** Nếu không có chuyển đổi đổ về, các chiến lược đấu thầu tự động (`Target CPA`, `Maximize Conversions`, `Target ROAS`) sẽ "học mò", phân phối ngân sách lung tung dẫn đến lỗ nặng.

**Nguyên tắc sống còn:** Chuyển trọng tâm tối ưu từ **On-page (sau click)** sang **Pre-click (trước click) & Ngoại vi (ngoài web)**.

---

## 2. Chiến Lược Đấu Thầu & Kiểm Soát Traffic Ngoại Vi

### 2.1. Đấu thầu (Bidding Strategy)
| Tình trạng dữ liệu chuyển đổi | Chiến lược thầu BẮT BUỘC | Chiến lược TUYỆT ĐỐI TRÁNH |
| :--- | :--- | :--- |
| **Không đo được** HOẶC **Đo bằng tool ngoài (không bắn về Google)** | **Maximize Clicks có đặt trần Max CPC** hoặc **Manual CPC (CPC thủ công)** | `Maximize Conversions`, `Target CPA`, `Target ROAS` |
| **Đo được và bắn về Google Ads (Import/CRM/Call)** | Đạt tối thiểu **20–30 chuyển đổi/tháng** mới được chuyển sang `Maximize Conversions` hoặc `Target CPA` | Đổi sang Target CPA ngay từ ngày đầu khi tài khoản chưa có data chuyển đổi |

### 2.2. Kiểm soát chất lượng tìm kiếm (Pre-click Qualification)
1. **Loại bỏ Broad Match:** Chỉ dùng từ khóa khớp cụm từ (`"từ khóa"`) và khớp chính xác (`[từ khóa]`).
2. **Lọc khách ngay trên mẫu quảng cáo:**
   - Đưa mức giá sàn, phân khúc khách hàng hoặc điều kiện phục vụ vào tiêu đề để người không có nhu cầu không click gây tốn tiền.
3. **Khai thác tiện ích ngoại vi (Không cần vào web):**
   - **Call Asset (Tiện ích cuộc gọi):** Đo cuộc gọi trực tiếp từ bảng kết quả tìm kiếm Google.
   - **Lead Form Asset (Tiện ích biểu mẫu):** Cho khách điền form trực tiếp trên giao diện Google, dữ liệu tải về qua file CSV hoặc Webhook vào CRM.

---

## 3. Giải Mã Hệ Thống Đo Lường & Các Cột Chuyển Đổi Google Ads

### 3.1. Phân biệt: Lượt chuyển đổi vs. Lượt chuyển đổi theo thời gian chuyển đổi (By Conv. Time)
Đây là nguồn gốc gây tranh cãi lớn nhất giữa người chạy ads và kế toán/CRM:

| Tiêu chí | Lượt chuyển đổi (Mặc định - By Click Time) | Conversions (by conv. time) |
| :--- | :--- | :--- |
| **Cơ chế ghi nhận** | Gán chuyển đổi về **ngày người dùng BẤM quảng cáo**. | Gán chuyển đổi vào **ngày người dùng CHỐT ĐƠN / ĐIỀN FORM**. |
| **Tính chất dữ liệu** | **Hồi tố (Thay đổi theo thời gian):** Số liệu các ngày trước đó sẽ tăng lên nếu hôm nay khách quay lại mua. | **Cố định theo ngày:** Ngày nào khách chốt thì ghi nhận đúng ngày đó. |
| **Ứng dụng thực tế** | **Dành cho Media Buyer & Thuật toán:** Đo chính xác click của ngày nào mang lại hiệu quả; máy học dùng số liệu này để học. | **Dành cho Kế toán & Đối soát CRM:** Khớp số lượng đơn thực nhận trong ngày giữa CRM và báo cáo Google. |

*Ví dụ minh họa:* Khách click vào quảng cáo thứ 2 (chi phí 50.000đ). Đến thứ 6 khách mới chốt đơn:
- Trên cột mặc định: Thứ 2 hiển thị 1 chuyển đổi (CPA: 50.000đ); Thứ 6 hiển thị 0 chuyển đổi.
- Trên cột By conv. time: Thứ 2 hiển thị 0 chuyển đổi; Thứ 6 hiển thị 1 chuyển đổi (Chi phí = 0đ).

### 3.2. Phân biệt: Lượt chuyển đổi (Conversions) vs. Tất cả lượt chuyển đổi (All Conversions)
- **Lượt chuyển đổi:** Chỉ tính các **Hành động chuyển đổi CHÍNH (Primary Actions)** mà bạn chọn để tối ưu (mua hàng, điền form thực tế).
- **Tất cả lượt chuyển đổi:** Gom cả **Mục tiêu chính + Mục tiêu PHỤ (Secondary Actions)** (ví dụ: click vào xem hướng dẫn, xem trang bảng giá). Không dùng cột này để tính CPA chốt đơn vì sẽ bị ảo.

---

## 4. Bảng Cột Tiêu Chuẩn Cho Từng Kịch Bản Đo Lường

### Kịch bản 1: Không can thiệp được web & Không có dữ liệu chuyển đổi
*Mục tiêu: Đảm bảo không bị lãng phí ngân sách vào click rác, giữ giá click rẻ nhất.*

1. **Chiến dịch / Nhóm quảng cáo** (`Campaign / Ad group`)
2. **Trạng thái** (`Status`)
3. **Chi phí** (`Cost`) — Trọng tâm kiểm soát dòng tiền.
4. **Lượt nhấp** (`Clicks`)
5. **Lượt hiển thị** (`Impressions`)
6. **CPC trung bình** (`Avg. CPC`) — Giữ ổn định, không để vọt giá thầu.
7. **CTR** (`Click-through Rate`) — Đo độ hút và độ liên quan của tiêu đề.
8. **Cuộc gọi qua số điện thoại trên quảng cáo** (`Phone Calls`) & **PTR** (Tỷ lệ cuộc gọi)
9. **Tỷ lệ hiển thị bị mất do ngân sách** (`Search lost IS (budget)`)
10. **Tỷ lệ hiển thị bị mất do thứ hạng** (`Search lost IS (rank)`)
*Loại bỏ hoàn toàn:* `Conversions`, `Cost / conv.`, `Landing page experience`.

---

### Kịch bản 2: Đo chuyển đổi bằng phần mềm thứ ba (Không bắn ngược về Google Ads)
*Mục tiêu: Lấy số liệu Google Ads đối soát với số liệu phần mềm ngoài.*

- Giữ toàn bộ 10 cột của **Kịch bản 1**.
- **Công thức tính CPA ngoài hệ thống:**
  $$\text{Real CPA} = \frac{\text{Chi phí trên Google Ads}}{\text{Tổng chuyển đổi ghi nhận trên Tool ngoài}}$$
- **Tỷ lệ thất thoát click (Discrepancy Rate):**
  $$\text{Tỷ lệ thất thoát} = \frac{\text{Lượt nhấp (Google Ads)} - \text{Lượt truy cập (Tool ngoài)}}{\text{Lượt nhấp (Google Ads)}} \times 100\%$$
  - *Bình thường:* $5\% - 12\%$.
  - *Bất thường ($> 20\%$):* Cần kiểm tra server web đối tác bị nghẽn tải hoặc click tặc.

---

### Kịch bản 3: Ghi nhận chuyển đổi ngoại vi và bắn ngược về Google Ads (Import / CRM / Webhook)
*Mục tiêu: Đưa dữ liệu chuyển đổi thực vào giao diện để chạy tối ưu và máy học.*

1. **Chiến dịch / Nhóm quảng cáo**
2. **Trạng thái**
3. **Lượt chuyển đổi** (`Conversions`) — Dữ liệu thực từ ngoài bắn về.
4. **Chi phí / lượt chuyển đổi** (`Cost / conv.` - CPA)
5. **Tỷ lệ chuyển đổi** (`Conv. rate`)
6. **Chi phí** (`Cost`)
7. **Lượt nhấp** (`Clicks`)
8. **CPC trung bình** (`Avg. CPC`)
9. **CTR**
10. **Tỷ lệ hiển thị trên Mạng tìm kiếm** (`Search Impr. share`)
11. **Tỷ lệ hiển thị bị mất do ngân sách** (`Search lost IS (budget)`)
12. **Tỷ lệ hiển thị bị mất do thứ hạng** (`Search lost IS (rank)`)

---

## 5. Hướng Dẫn Thiết Lập Cột Tùy Chỉnh (Custom Columns) Thực Chiến

Cột tùy chỉnh giúp tạo ra các công thức phân tích chuyên sâu mà Google Ads không có sẵn mặc định:

```
Vào Chiến dịch -> [Cột] -> [Sửa đổi cột] -> Cuộn xuống dưới cùng bấm: [+ Cột tùy chỉnh]
```

### 5.1. Bộ 5 Cột Tùy Chỉnh Đắt Giá Nhất

| Tên Cột | Định Dạng | Công Thức Chi Tiết | Cách Lọc Phân Đoạn (Bảng Bên Phải) | Ý Nghĩa Thực Chiến |
| :--- | :---: | :--- | :--- | :--- |
| **CPA Chuyển Đổi Thực** | Tiền tệ (`đ`) | `Chi phí / Lượt chuyển đổi` | Bấm vào `Lượt chuyển đổi` -> Bảng phải chọn mục **Conversion action** (hoặc Conversion source) chọn đúng hành động chính | Tránh bị pha loãng bởi các chuyển đổi phụ, biết chính xác 1 đơn/lead giá bao nhiêu. |
| **CVR Mobile** | Phần trăm (`%`) | `Lượt chuyển đổi / Lượt nhấp` | Lọc `Device: Mobile` cho cả 2 chỉ số | Đo lường độ mượt của web trên di động khi không xem được code web. |
| **Chi Phí / Ngày** | Tiền tệ (`đ`) | `Chi phí / report_days_count()` | Không cần lọc | Xem tốc độ tiêu tiền bình quân mỗi ngày chuẩn xác trong bất kỳ khung ngày nào được chọn. |
| **Tổng Mất Hiển Thị** | Phần trăm (`%`) | `Search lost IS (budget) + Search lost IS (rank)` | Không cần lọc | Biết tổng dung lượng thị trường bị bỏ lỡ để tính toán kế hoạch mở rộng. |
| **Cảnh Báo CPA** | Văn bản (`Text`) | `if(Chi phí/Lượt chuyển đổi > [Ngưỡng_Lỗ], "VƯỢT TRẦN", "AN TOÀN")` | Không cần lọc | Đèn tín hiệu tự động quét nhanh nhóm quảng cáo đang bị lỗ. |

*(Nếu có doanh thu chốt đơn: Tạo thêm cột **ROAS Thực Tế** = `Giá trị chuyển đổi / Chi phí`, định dạng Số).*

---

## 6. Xử Lý Các Sự Cố Giao Diện & Thao Tác Thường Gặp

### Sự cố: Không tìm thấy mục `Conversion action` ở bảng phân đoạn bên phải?
1. **Do nằm khuất dưới màn hình:** Bảng phân đoạn có thanh cuộn riêng. Cuộn chuột xuống dưới mục `Top vs. Other` sẽ thấy mục `Conversion action`.
2. **Tìm nhanh:** Gõ thẳng chữ `action` vào thanh kính lúp **Tìm kiếm** ở đầu bảng phân đoạn.
3. **Khi nào KHÔNG CẦN lọc?** Nếu tài khoản của bạn chỉ tạo **duy nhất 1 hành động chuyển đổi chính** (ví dụ chỉ có 1 webhook nhận đơn), thì công thức mặc định `Chi phí / Lượt chuyển đổi` đã phản ánh chính xác 100% CPA của hành động đó, không cần lọc phân đoạn.

---

## 7. Quy Trình 2 Phút Soát & Ra Quyết Định Tối Ưu Hàng Ngày

Khi mở bảng báo cáo đã cài đặt các cột trên, thực hiện theo thứ tự 4 bước:

```mermaid
flowchart TD
    A[Mở Bảng Báo Cáo Chiến Dịch] --> B{Cột 'Cảnh Báo CPA'?}
    B -- "VƯỢT TRẦN" --> C[Hạ giá thầu từ khóa / Phủ định cụm từ tìm kiếm rác]
    B -- "AN TOÀN" --> D{Cột 'Tổng Mất Hiển Thị'?}
    D -- "Mất do Ngân sách > 30%" --> E[CPA đang rẻ mà thiếu tiền: Bơm thêm ngân sách ngày]
    D -- "Mất do Thứ hạng > 30%" --> F[Tối ưu mẫu quảng cáo & Tăng nhẹ Max CPC]
    E --> G{So sánh CVR Mobile vs Tổng thể}
    F --> G
    C --> G
    G -- "Mobile CVR quá thấp" --> H[Giảm giá thầu thiết bị di động: -20% đến -50%]
    G -- "Mobile CVR tốt" --> I[Giữ nguyên cấu hình, hoàn tất soát xét]
```

1. **Bước 1 (Dập lửa):** Quét cột `Cảnh Báo CPA`. Nhóm nào báo `VƯỢT TRẦN` thì click vào tab Từ khóa để hạ giá thầu hoặc phủ định từ khóa tiêu cực.
2. **Bước 2 (Kiểm tra thiết bị):** So sánh `CVR Mobile` với tỷ lệ chung. Nếu Mobile ra chuyển đổi kém do web đối tác lỗi giao diện điện thoại $\rightarrow$ Đặt điều chỉnh giá thầu Mobile `-30%` hoặc `-50%`.
3. **Bước 3 (Soát ngân sách):** Xem `Chi Phí / Ngày` để kiểm soát không bị cạn ngân sách giữa tháng.
4. **Bước 4 (Mở rộng quy mô):** Xem `Tổng Mất Hiển Thị`. Nếu nhóm quảng cáo đang có CPA rẻ mà mất do ngân sách $> 30\%$, tự tin tăng thêm $15\% - 20\%$ ngân sách ngày để gia tăng lợi nhuận.
