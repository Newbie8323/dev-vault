# [KN-011] Tùy Biến Cột Tùy Chỉnh Khi Đo Chuyển Đổi Không Phải Cuộc Gọi (Đo Form, Mua Hàng, Lead CRM, App)

---

### 1. Bản Chất Đo Chuyển Đổi Ngoại Vi (Không Phải Cuộc Gọi & Không Can Thiệp Web)

Khi không đo cuộc gọi và không sửa web, chuyển đổi bạn đo được thực chất đến từ một trong các nguồn:
1. **Tiện ích biểu mẫu khách hàng tiềm năng trên Google (Lead Form Assets):** Khách điền form trực tiếp trên Google Search.
2. **Offline Conversion Import (OCI):** Bắn dữ liệu chốt đơn/mua hàng/hợp đồng từ CRM, POS hoặc trang cảm ơn từ bên thứ ba về Google Ads qua mã `gclid`.
3. **Chuyển đổi tải ứng dụng (App Install / First Open):** Người dùng bấm quảng cáo cài app và mở app.
4. **Liên kết tài khoản bên ngoài:** GA4 của một tên miền khác, cổng thanh toán hoặc hệ thống Affiliate.

---

### 2. Cách Điều Chỉnh Công Thức Cho 5 Cột Tùy Chỉnh

Khi chuyển đổi của bạn là **Lead (Form), Đơn Hàng (Purchase), Lượt Tải (App), hoặc Đăng Ký (Sign-up)**:

---

#### 🟢 CỘT 1: `CPA Thực Tế` (Thay vì CPA Cuộc Gọi)

* **Ô [Tên*]:** Đổi thành tên loại chuyển đổi của bạn:
  - Nếu là khách điền form: `CPA Form` hoặc `CPA Lead`
  - Nếu là bán hàng/chốt đơn: `CPA Đơn Hàng`
  - Nếu là đăng ký tài khoản: `CPA Đăng Ký`
* **Ô [Mô tả]:** `Chi phí thực tế để mang lại 1 chuyển đổi cốt lõi`
* **Ô [Định dạng dữ liệu]:** **Tiền tệ (₫)**
* **Khung công thức (Thao tác cụ thể):**
  1. Bấm `+ Cột` $\rightarrow$ Chọn `Chi phí`.
  2. Bấm dấu chia `/`.
  3. Bấm `+ Cột` $\rightarrow$ Chọn `Lượt chuyển đổi`.
  4. **Bước then chốt:** Ở bảng phân đoạn bên phải, cuộn xuống mục **Hành động chuyển đổi (Conversion action)**.
     - Bạn sẽ thấy danh sách các tên hành động bạn đã cài đặt trước đó trong tài khoản (ví dụ: *Gửi biểu mẫu khách hàng tiềm năng*, *Purchase*, *Submit Lead*,...).
     - **Tích chọn chính xác tên hành động chuyển đổi đó** (Bỏ qua các hành động khác).
* Bấm **Lưu**.

---

#### 🟢 CỘT 2: `CVR Mobile` (Tỷ Lệ Chuyển Đổi Form / Đơn Trên Điện Thoại)

* **Ô [Tên*]:** `CVR Mobile`
* **Ô [Mô tả]:** `Tỷ lệ chốt form/đơn riêng của người dùng điện thoại`
* **Ô [Định dạng dữ liệu]:** **Số phần trăm (%)**
* **Khung công thức:**
  - `Lượt chuyển đổi (Lọc Thiết bị: Điện thoại di động)` / `Lượt nhấp (Lọc Thiết bị: Điện thoại di động)`
* **Ý nghĩa:** Dù không phải cuộc gọi, chỉ số này vẫn cực kỳ quan trọng:
  - Nếu trang đích không sửa được nhưng form điền quá dài, khách trên điện thoại sẽ không điền được $\rightarrow$ `CVR Mobile` sẽ cực thấp (dưới 1%).
  - Khi thấy chỉ số này thấp, bạn lập tức điều chỉnh giá thầu cho Mobile giảm xuống hoặc chuyển sang dùng *Tiện ích biểu mẫu điền ngay trên Google*.

---

#### 🟢 CỘT 3: `Chi Phí / Ngày` (Giữ Nguyên)
* **Ô [Tên*]:** `Chi Phí / Ngày`
* **Ô [Định dạng dữ liệu]:** **Tiền tệ (₫)**
* **Công thức:** `Chi phí / report_days_count()`
* **Ý nghĩa:** Đo lường tốc độ chi tiêu theo thời gian thực, không phụ thuộc vào loại chuyển đổi.

---

#### 🟢 CỘT 4: `Tổng Mất Hiển Thị` (Giữ Nguyên)
* **Ô [Tên*]:** `Tổng Mất Hiển Thị`
* **Ô [Định dạng dữ liệu]:** **Số phần trăm (%)**
* **Công thức:** `Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (ngân sách) + Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (thứ hạng)`

---

#### 🟢 CỘT 5: `Cảnh Báo CPA` (Điều Chỉnh Theo Ngưỡng Lợi Nhuận)
* **Ô [Tên*]:** `Cảnh Báo CPA`
* **Ô [Định dạng dữ liệu]:** **Văn bản**
* **Khung công thức:**
  ```text
  if(Chi phí / Lượt chuyển đổi > [Ngưỡng_Tối_Đa_Của_Loại_Chuyển_Đổi_Đó], "CẦN TỐI ƯU", "HIỆU QUẢ")
  ```
  *(Ví dụ nếu giá 1 Lead điền form tối đa là 80.000₫: `if(Chi phí / Lượt chuyển đổi > 80000, "CẦN TỐI ƯU", "HIỆU QUẢ")`)*

---

### 3. Cột Bổ Sung Đắt Giá (Nếu Chuyển Đổi Có Giá Trị Doanh Thu / Đơn Hàng)

Nếu chuyển đổi bạn đo được có **giá trị tiền (Doanh thu)** gửi về Google Ads:

#### 📌 Cột Tùy Chỉnh 6: `ROAS Thực Tế` (Tỷ suất lợi nhuận trên chi phí quảng cáo)
* **Ô [Tên*]:** `ROAS Thực Tế`
* **Ô [Mô tả]:** `Doanh thu mang về chia cho chi phí quảng cáo`
* **Ô [Định dạng dữ liệu]:** **Số (123)** *(hoặc Số phần trăm %)*
* **Công thức:**
  ```text
  Giá trị chuyển đổi / Chi phí
  ```
* **Cách đọc:** 
  - Nếu `ROAS = 3.5` (hoặc `350%`): Bạn bỏ 1 đồng quảng cáo thu về 3.5 đồng doanh thu.
  - Ngưỡng hòa vốn thường nằm ở mức 2.0 - 3.0 tùy ngành. Nhìn vào cột này biết ngay nhóm nào đang sinh lời tốt nhất.
