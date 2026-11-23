# [KN-006] Thiết Lập Bảng Cột Google Ads Khi Ghi Nhận Được Chuyển Đổi Nhưng Không Can Thiệp Web

> **Mã tài liệu:** KN-006  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Columns Setup with Offline/Imported Conversions (No Web Access)  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `offline-conversions`, `imported-conversions`, `no-web-access`, `cpa`, `custom-columns`

---

## 1. Bản chất tình huống (Context)

- **Website:** Vẫn là hộp đen (không có quyền sửa code, không gắn được Google Tag/GTM trực tiếp trên trang).
- **Chuyển đổi (Conversions):** **Ghi nhận được và bắn ngược về Google Ads** thông qua một trong các phương thức:
  1. *Offline Conversion Import (OCI):* Bắn dữ liệu đơn/lead từ CRM/Excel vào Google Ads qua mã `GCLID` hoặc `Enhanced Conversions for Leads`.
  2. *Zapier / Make / Webhook:* Đẩy chuyển đổi tự động từ cổng thanh toán/app thứ ba vào Google Ads API.
  3. *Google Analytics 4 liên kết:* Tài khoản GA4 của đối tác đã liên kết sẵn với tài khoản Google Ads.
- **Giá trị cốt lõi:** Vì Google Ads **đã có dữ liệu chuyển đổi thực**, bạn có thể kích hoạt lại các chỉ số hiệu quả kinh doanh (Conversions, CPA, Conv. Rate) và thậm chí chạy được **Smart Bidding (Target CPA, Maximize Conversions)** dù không chạm vào web!

---

## 2. Tên bảng cột đề xuất (Preset Name)

- **Tên hiển thị:** `[Imported-Conv] Hiệu Quả & Chuyển Đổi Ngoại Vi`  
  *(hoặc tiếng Anh: `[Imported-Conv] Performance & CPA`)*

---

## 3. Bảng 12 chỉ số BẮT BUỘC theo dõi

Sắp xếp theo thứ tự ưu tiên từ: **Quản trị $\rightarrow$ Chuyển đổi thực $\rightarrow$ Chi phí $\rightarrow$ Hiệu suất Traffic $\rightarrow$ Thị phần**:

| STT | Tên cột (EN) | Tên cột (VI) | Nhóm | Ý nghĩa & Hành động cụ thể |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Campaign / Ad group** | Chiến dịch / Nhóm QC | Cơ bản | Định danh đối tượng phân tích |
| **2** | **Status** | Trạng thái | Quản trị | Trạng thái hoạt động và chiến lược giá thầu |
| **3** | **Conversions** | Lượt chuyển đổi | Hiệu quả cốt lõi | **Số đơn/lead thực tế** được import ngược về Google Ads |
| **4** | **Cost / conv.** | Chi phí / chuyển đổi (CPA) | Hiệu quả cốt lõi | **Chi phí để có 1 chuyển đổi thực** (Cột quyết định lãi/lỗ) |
| **5** | **Conv. rate** | Tỷ lệ chuyển đổi | Sức khỏe phễu | Tỷ lệ lượt click sinh ra chuyển đổi thực |
| **6** | **Cost** | Chi phí | Chi phí | Tổng tiền quảng cáo đã tiêu |
| **7** | **Clicks** | Số lượt nhấp | Lưu lượng | Lượng truy cập gửi về link web |
| **8** | **Avg. CPC** | CPC trung bình | Giá thầu | Giá tiền bình quân phải trả cho 1 click |
| **9** | **CTR** | Tỷ lệ nhấp chuột | Hấp dẫn | Đánh giá độ hút khách của mẫu quảng cáo |
| **10** | **Search Impr. share** | Tỷ lệ hiển thị TK | Thị phần | Thị phần bạn đang chiếm trên các từ khóa chuyển đổi cao |
| **11** | **Search lost IS (budget)** | Mất hiển thị do ngân sách | Tối ưu tiền | Nếu **Cost / conv. đang rẻ** mà cột này > 30% $\rightarrow$ **Tăng ngay ngân sách** |
| **12** | **Search lost IS (rank)** | Mất hiển thị do thứ hạng | Tối ưu thầu | Bị mất hiển thị do Ad Rank thấp $\rightarrow$ Cải thiện mẫu tin hoặc tăng Target CPA |

*(Nếu có dữ liệu về giá trị đơn hàng được import về, thêm 2 cột: **Conv. value (Giá trị chuyển đổi)** và **Conv. value / Cost (ROAS)** ngay sau cột `Cost / conv.`)*.

---

## 4. Những chỉ số VẪN PHẢI BỎ RA KHỎI BẢNG

Dù đã đo được chuyển đổi nhưng do **vẫn không can thiệp được vào website**, bạn tuyệt đối không đưa cột này vào:
- ❌ **Landing page experience (Trải nghiệm trang đích):** Bạn không sửa được tốc độ, code, hay giao diện web. Đưa vào chỉ làm rối việc đánh giá vì bạn không thể cải thiện trực tiếp chỉ số này.

---

## 5. Quy trình ra quyết định khi dùng bộ cột này

```mermaid
flowchart TD
    A["Kiểm tra cột Cost / conv. (CPA)"] --> B{"CPA có đạt kỳ vọng?"}
    B -- "CÓ (Đang rẻ & có lãi)" --> C["Soi cột Search lost IS (budget)"]
    C -- "> 30%" --> D["TĂNG NGÂN SÁCH NGÀY (Vét thêm chuyển đổi)"]
    C -- "< 10%" --> E["Soi cột Search lost IS (rank) để nâng Ad Rank"]
    B -- "KHÔNG (CPA quá đắt)" --> F["Soi cột Clicks & Conv. rate"]
    F --> G["Rà soát Search Terms để phủ định từ khóa rác"]
    F --> H["Giảm giá thầu hoặc đổi nhóm đối tượng mục tiêu"]
```
