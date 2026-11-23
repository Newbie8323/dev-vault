# Cẩm Nang Google Ads Cho Traveloka & Trip.com: Tối Ưu Chiến Dịch Khi Không Có Chuyển Đổi Về Google Ads

> **Mã chuyên đề:** `CD-001`  
> **Chuyên mục:** Kinh nghiệm / Google Ads Thực Chiến  
> **Áp dụng cho:** Các chiến dịch chạy cho **Traveloka, Trip.com, Agoda, Booking** (ngành Du lịch / Vé máy bay / Phòng khách sạn).  
> **Bản chất kỹ thuật:** Trang đích đối tác đóng kín, không can thiệp được web, **hoàn toàn KHÔNG tải được dữ liệu chuyển đổi về tài khoản Google Ads** (chỉ xem được đơn/hoa hồng trên dashboard đối tác).

---

## MỤC LỤC
- [1. Tư Duy Sống Còn Khi Chạy Ads Traveloka / Trip.com](#1-tư-duy-sống-còn-khi-chạy-ads-traveloka--tripcom)
- [2. Chiến Lược Đấu Thầu & Kiểm Soát Từ Khóa Chặt Chẽ](#2-chiến-lược-đấu-thầu--kiểm-soát-từ-khóa-chặt-chẽ)
- [3. Bảng Cột Dữ Liệu Chuẩn Trên Google Ads](#3-bảng-cột-dữ-liệu-chuẩn-trên-google-ads)
- [4. Bộ Cột Tùy Chỉnh (Custom Columns) Chuyên Biệt](#4-bộ-cột-tùy-chỉnh-custom-columns-chuyên-biệt)
- [5. Quy Trình Đối Soát Ngoại Vi & Ra Quyết Định Tối Ưu](#5-quy-trình-đối-soát-ngoại-vi--ra-quyết-định-tối-ưu)

---

## 1. Tư Duy Sống Còn Khi Chạy Ads Traveloka / Trip.com

Khi chạy Traveloka hoặc Trip.com qua Google Ads:
1. **Google Ads hoàn toàn "mù" kết quả:** Tài khoản chỉ biết bạn đã tiêu bao nhiêu tiền và kéo được bao nhiêu click, hoàn toàn không biết khách có bấm đặt vé máy bay hay thanh toán phòng khách sạn không.
2. **Cột chuyển đổi mặc định bằng 0:** Các chỉ số `Lượt chuyển đổi`, `Tỷ lệ chuyển đổi`, `Chi phí / lượt chuyển đổi (CPA)` trên giao diện Google Ads sẽ luôn là con số **0**.
3. **Mục tiêu tối ưu:** Tập trung 100% vào **Chất lượng truy cập trước cú nhấp (Pre-click Intent)** và **Giữ giá nhấp chuột (CPC) ở mức an toàn** để bảo vệ biên lợi nhuận hoa hồng.

---

## 2. Chiến Lược Đấu Thầu & Kiểm Soát Từ Khóa Chặt Chẽ

### 2.1. Chiến Lược Đấu Thầu (Bidding Strategy)
| Chiến lược BẮT BUỘC DÙNG | Chiến lược TUYỆT ĐỐI CẤM |
| :--- | :--- |
| **Maximize Clicks (Tối đa hóa lượt nhấp) CÓ ĐẶT TRẦN Max CPC**<br>hoặc **Manual CPC (CPC thủ công)** | **`Maximize Conversions`, `Target CPA`, `Target ROAS`**<br>*(Lý do: Do không có dữ liệu đơn hàng trả về, các chiến lược thầu tự động này sẽ "học mò", tự động đẩy CPC lên cực cao dẫn đến cháy tài khoản lỗ nặng).* |

### 2.2. Kiểm Soát Từ Khóa & Mẫu Tin Nhằm Tránh Click Tặc
1. **Cấm dùng Khớp mở rộng (Broad Match):** Chỉ dùng **Khớp cụm từ (`"từ khóa"`)** và **Khớp chính xác (`[từ khóa]`)**.
2. **Phủ định ngay từ đầu các từ khóa thông tin chung chung:**
   - Phủ định: *kinh nghiệm, review, hình ảnh, có nên, ở đâu rẻ, lừa đảo, tuyển dụng, số điện thoại chăm sóc khách hàng*.
3. **Mẫu quảng cáo phải lọc khách có nhu cầu mua vé/đặt phòng thực tế:**
   - Tiêu đề đưa rõ hành động và giá: *"Đặt Vé Máy Bay Đi Đà Nẵng - Giá Chỉ Từ 699K"*, *"Đặt Phòng Khách Sạn Đà Lạt - Giảm Đến 30% Trên Traveloka"*.

---

## 3. Bảng Cột Dữ Liệu Chuẩn Trên Google Ads

Trên giao diện Google Ads, hãy tạo một preset cột đặt tên là **`[Traveloka/Trip] Kiểm Soát Traffic & Chi Phí`** gồm đúng các chỉ số sau:

| STT | Tên cột hiển thị | Ý nghĩa vận hành |
| :---: | :--- | :--- |
| **1** | **Chiến dịch / Nhóm quảng cáo** | Quản lý phân cấp theo tuyến bay hoặc khu vực khách sạn. |
| **2** | **Trạng thái** | Bật / Tắt chiến dịch. |
| **3** | **Chi phí (Cost)** | Trọng tâm kiểm soát số tiền đã tiêu hàng ngày/tháng. |
| **4** | **Lượt nhấp (Clicks)** | Số lượng người dùng đã click chuyển hướng sang Traveloka/Trip. |
| **5** | **CPC trung bình (Avg. CPC)** | Giá tiền bình quân cho 1 lượt nhấp. Bắt buộc kiểm soát CPC thấp hơn ngưỡng hòa vốn. |
| **6** | **CTR (Tỷ lệ nhấp)** | Đo lường mức độ hút khách và độ liên quan của mẫu quảng cáo. |
| **7** | **Lượt hiển thị (Impressions)** | Độ phủ của từ khóa. |
| **8** | **Tỷ lệ hiển thị bị mất trên Mạng tìm kiếm (ngân sách)** | Nếu từ khóa đang mang lại hoa hồng tốt mà chỉ số này cao $\rightarrow$ Cân nhắc tăng ngân sách ngày. |
| **9** | **Tỷ lệ hiển thị bị mất trên Mạng tìm kiếm (thứ hạng)** | Đo lường vị trí hiển thị so với đối thủ. |

> **Lưu ý:** Xóa sạch các cột `Conversions`, `Cost / conv.`, `Conv. rate`, `ROAS` khỏi giao diện để tránh làm rối mắt và nhầm lẫn số liệu.

---

## 4. Bộ Cột Tùy Chỉnh (Custom Columns) Chuyên Biệt

Để hỗ trợ kiểm soát tài khoản Traveloka / Trip.com nhanh chóng, hãy tạo 3 cột tùy chỉnh sau:

### Cột 1: Tốc Độ Đốt Tiền / Ngày
- **Tên cột:** `Chi Phí / Ngày`
- **Định dạng dữ liệu:** Tiền tệ (`đ`)
- **Công thức:** `Chi phí / report_days_count()`
- **Ý nghĩa:** Kiểm soát tốc độ tiêu ngân sách bình quân mỗi ngày, tránh bị cạn tiền giữa tháng.

### Cột 2: Cảnh Báo Giá Click Vượt Trần (CPC Alert)
- **Tên cột:** `Cảnh Báo CPC`
- **Định dạng dữ liệu:** Văn bản (`Text`)
- **Công thức:** `if(Avg. CPC > [Ngưỡng_CPC_Tối_Đa], "CPC CAO - HẠ GIÁ", "AN TOÀN")`
  *(Ví dụ ngưỡng CPC hòa vốn tuyến Hà Nội - Sài Gòn là 3.000đ thì công thức là: `if(Avg. CPC > 3000, "CPC CAO - HẠ GIÁ", "AN TOÀN")`)*.

### Cột 3: Tổng Mất Thị Phần Hiển Thị
- **Tên cột:** `Tổng Mất Hiển Thị (%)`
- **Định dạng dữ liệu:** Phần trăm (`%`)
- **Công thức:** `Search lost IS (budget) + Search lost IS (rank)`

---

## 5. Quy Trình Đối Soát Ngoại Vi & Ra Quyết Định Tối Ưu

Do không có chuyển đổi tự động trên Google Ads, việc tối ưu thực hiện qua chu trình **đối soát số liệu hàng ngày giữa 2 màn hình**:

```mermaid
flowchart TD
    A[Màn hình 1: Chi Phí Trên Google Ads] --> C[Bảng Tính Đối Soát Hàng Ngày / Tuần]
    B[Màn hình 2: Doanh Thu & Hoa Hồng Trên Traveloka / Trip] --> C
    C --> D{Tính Lợi Nhuận Thực Tế: Hoa Hồng - Chi Phí}
    D -- "Lợi nhuận ÂM (Lỗ)" --> E[Hạ trần Max CPC / Phủ định thêm từ khóa rác / Tắt nhóm từ khóa đắt]
    D -- "Lợi nhuận DƯƠNG (Lãi)" --> F{Kiểm tra Cột 'Mất do ngân sách' trên Google Ads}
    F -- "Mất do ngân sách > 30%" --> G[Tăng thêm 20% ngân sách ngày để gom thêm đơn lãi]
    F -- "Mất do ngân sách thấp" --> H[Giữ nguyên cấu hình tối ưu]
```

1. **Công thức tính giá hòa vốn tối đa cho 1 click (Breakeven CPC):**
   $$\text{Max CPC Cho Phép} = \text{Hoa hồng trung bình 1 đơn} \times \text{Tỷ lệ chốt đơn ước tính (CVR trên Traveloka)}$$
   *Ví dụ:* 1 đơn vé máy bay Traveloka trả hoa hồng 50.000đ. Ước tính cứ 50 click thì có 1 người đặt vé (CVR = 2%):
   $$\text{Max CPC Cho Phép} = 50.000đ \times 2\% = 1.000đ$$
   $\rightarrow$ Trên Google Ads bạn chỉ được đặt trần Max CPC tối đa là **1.000đ**. Nếu CPC vọt lên 1.500đ là chắc chắn chiến dịch bị lỗ.

2. **Hành động hàng ngày:**
   - Mở báo cáo Cụm từ tìm kiếm (Search Terms) trên Google Ads $\rightarrow$ Phủ định toàn bộ các từ khóa không có ý định mua vé ngay lập tức.
   - Soát cột `Cảnh Báo CPC`: Nhóm nào vọt giá thì hạ ngay giá thầu.
