# [KN-005] Bảng Cột Google Ads Khi Đo Chuyển Đổi Bằng Phần Mềm Thứ Ba (Pure Traffic & Cost Tracking)

> **Mã tài liệu:** KN-005  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Columns Setup with 3rd-Party Conversion Tracker (CRM/BI/Internal Tracker)  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `custom-columns`, `3rd-party-tracker`, `traffic-quality`, `cost-control`

---

## 1. Bản chất tình huống (Context)

- **Môi trường hoạt động:** Không có quyền chỉnh sửa website, không nhận cuộc gọi trên Google, không cấu hình Google Tag/GTM trên tài khoản Google Ads.
- **Cơ chế đo lường chuyển đổi:** Toàn bộ dữ liệu chuyển đổi (leads, đơn hàng, doanh thu) được đo lường riêng biệt qua **phần mềm thứ ba** (hệ thống CRM, Affiliate Tracker, phần mềm nội bộ, Voluum, Keitaro, Google Analytics riêng biệt,...).
- **Mục tiêu trên tài khoản Google Ads:** Quản lý tài khoản chỉ với 2 nhiệm vụ cốt lõi:
  1. Mua đúng lượng truy cập tiềm năng nhất với giá rẻ nhất (Traffic Quality & Cost Efficiency).
  2. Xuất chính xác số tiền đã chi theo từng chiến dịch/từ khóa để đối soát (Reconcile) với phần mềm thứ ba.

---

## 2. Tên bảng cột đề xuất

- **Tên hiển thị:** `[External-Tracker] Traffic & Cost Control`  
  *(hoặc tiếng Việt: `[Đo-Ngoại-Vi] Kiểm Soát Click & Chi Phí`)*

---

## 3. Bảng 10 chỉ số duy nhất cần quan tâm

Loại bỏ 100% cột chuyển đổi nội bộ Google. Bảng chỉ số được rút gọn thành đúng **10 cột hành động thực tế**:

| STT | Tên cột (EN) | Tên cột (VI) | Nhóm | Ý nghĩa & Hành động cụ thể |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Campaign / Ad group** | Chiến dịch / Nhóm QC | Cơ bản | Đối tượng phân bổ ngân sách |
| **2** | **Status** | Trạng thái | Quản trị | Nhận biết chiến dịch đang chạy hay hết tiền |
| **3** | **Cost** | Chi phí | Chi phí | **Số liệu sống còn:** Lấy số này chia cho chuyển đổi ở phần mềm ngoài để tính CPA thực tế |
| **4** | **Clicks** | Số lượt nhấp | Lưu lượng | Đối soát với số Click/Session mà phần mềm thứ ba ghi nhận được (phát hiện click ảo nếu lệch quá > 15-20%) |
| **5** | **Avg. CPC** | CPC trung bình | Giá thầu | Bạn đang mua 1 click với giá bao nhiêu |
| **6** | **CTR** | Tỷ lệ nhấp chuột | Chất lượng mẫu tin | Tiêu đề có thu hút đúng tệp người dùng không (Search tốt: 5% - 10%+) |
| **7** | **Impressions** | Lượt hiển thị | Quy mô | Độ bao phủ của từ khóa/chiến dịch trên thị trường |
| **8** | **Search Impr. share** | Tỷ lệ hiển thị TK | Thị phần | Bạn chiếm được bao nhiêu % tổng nhu cầu tìm kiếm của ngành |
| **9** | **Search lost IS (budget)** | Tỷ lệ mất do ngân sách | Tối ưu tiền | Nếu phần mềm ngoài báo lãi tốt mà cột này > 30% $\rightarrow$ Tăng thêm ngân sách |
| **10** | **Search lost IS (rank)** | Tỷ lệ mất do thứ hạng | Tối ưu thầu | Bị mất hiển thị do Ad Rank thấp $\rightarrow$ Tăng Max CPC hoặc tối ưu lại tiêu đề |

---

## 4. Ba (03) chỉ số bổ sung ở cấp Từ Khóa (Tab Keywords)

Riêng ở màn hình **Từ khóa tìm kiếm (Search Keywords)**, bổ sung 3 cột sau để tối ưu ép giá click rẻ xuống:

1. **Quality Score (Điểm chất lượng):** Thang điểm 1 - 10. Điểm $\ge 7$ sẽ giúp giảm giá CPC thực tế.
2. **Ad relevance (Độ liên quan của quảng cáo):** Đạt mức "Trên trung bình" để Google ưu tiên xếp hạng.
3. **Expected CTR (CTR dự kiến):** Thuật toán dự đoán tỷ lệ click của mẫu tin.

---

## 5. Quy trình làm việc đối soát giữa Google Ads và Phần Mềm Thứ Ba

```mermaid
flowchart LR
    A["Google Ads (Cost, Clicks, CPC)"] --> C["Bảng Đối Soát / Báo Cáo Tổng"]
    B["Phần Mềm Thứ Ba (Conversions, Revenue)"] --> C
    C --> D["CPA Thực = Cost / Conversions Ngoại Vi"]
    C --> E["Tỷ Lệ Thất Thoát Click = 1 - (Click Ngoại Vi / Clicks Google)"]
```

1. **Tính CPA thực tế:**
   $$\text{Real CPA} = \frac{\text{Cost (Cột số 3 trên Google Ads)}}{\text{Số chuyển đổi (Ghi nhận trên phần mềm thứ ba)}}$$
2. **Kiểm tra Click ảo (Click Fraud / Tracking Loss):**
   - So sánh `Clicks (Google Ads)` với `Lượt truy cập (Phần mềm thứ ba)`.
   - Độ lệch thông thường cho phép: **5% - 12%** (do rớt mạng, người dùng thoát trước khi web tải xong).
   - Nếu độ lệch **> 20%**: Kiểm tra lại tốc độ tải server hoặc rà soát click tặc.
3. **Chiến lược giá thầu bắt buộc:**
   - Dùng **Manual CPC (CPC thủ công)** hoặc **Maximize Clicks (Tối đa hóa lượt nhấp có đặt hạn mức CPC tối đa)**.
   - Tuyệt đối không bật Smart Bidding (Target CPA, Maximize Conversions) trong Google Ads.
