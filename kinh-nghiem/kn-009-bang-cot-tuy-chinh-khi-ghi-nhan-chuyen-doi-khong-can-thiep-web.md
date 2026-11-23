# [KN-009] Bộ Cột Tùy Chỉnh (Custom Columns) Chuyên Biệt Khi Ghi Nhận Được Chuyển Đổi Nhưng Không Can Thiệp Web

---

### 1. Bối Cảnh Thực Tế & Đặc Thù Dự Án
- **Tình trạng:** Bạn **không thể sửa code website** (không can thiệp được UX/UI, không gắn thêm pixel tùy biến).
- **Lợi thế:** Bạn **có ghi nhận được chuyển đổi** (bằng Google-hosted assets như Cuộc gọi/Lead form, hoặc đo qua CRM, phần mềm thứ 3 và đẩy/đối soát về Google Ads).
- **Điểm nghẽn cần giải quyết:** 
  1. Trang web là "hộp đen" (không tối ưu được trang đích) $\rightarrow$ Cần tách bạch hiệu quả theo thiết bị và lọc chặt từ khóa.
  2. Báo cáo chuyển đổi mặc định của Google dễ bị "nhiễu" do gom chung nhiều nguồn.
  3. Cần những chỉ số tài chính và cảnh báo trực tiếp ngay trên bảng quản lý để ra quyết định nhanh (bật/tắt/tăng tiền).

---

### 2. Danh Sách 5 Cột Tùy Chỉnh (Custom Columns) Cần Tạo Nhất & Lý Do

Dưới đây là 5 cột bạn nên tự tạo trong giao diện **Tạo cột tùy chỉnh**:

---

#### 📌 Cột 1: CPA Thực Tế Của Hành Động Trọng Yếu (Ví dụ: `CPA Cuộc Gọi` hoặc `CPA Lead`)
* **Cách lập công thức:**
  * Bấm `+ Cột` $\rightarrow$ Chọn `Chi phí`.
  * Toán tử chia `/`.
  * Bấm `+ Cột` $\rightarrow$ Chọn `Lượt chuyển đổi` $\rightarrow$ Nhìn sang bảng lọc phân đoạn bên phải, mục **Hành động chuyển đổi** $\rightarrow$ Chỉ tích chọn DUY NHẤT hành động bạn đo lường được (ví dụ: *Cuộc gọi từ quảng cáo* hoặc *Chuyển đổi ngoại vi đã tải lên*).
* **Định dạng dữ liệu:** **Tiền tệ (₫)**.
* **Vì sao cần cột này?**
  * Cột mặc định `Chi phí / ch.đổi` của Google tính trung bình mọi chuyển đổi (kể cả những chuyển đổi phụ không ra tiền). 
  * Cột này bóc tách chính xác: **Bạn phải bỏ bao nhiêu tiền để có 1 cuộc gọi hoặc 1 khách chốt thực tế**. Đây là căn cứ số 1 để biết nhóm quảng cáo nào đang mang lại khách hàng thật.

---

#### 📌 Cột 2: Tỷ Lệ Chuyển Đổi Trên Di Động (`CVR Mobile`)
* **Cách lập công thức:**
  * `Lượt chuyển đổi(Lọc Thiết bị: Thiết bị di động)` / `Lượt nhấp(Lọc Thiết bị: Thiết bị di động)`
* **Định dạng dữ liệu:** **Phần trăm (%)**.
* **Vì sao cần cột này?**
  * Khi không sửa được website, trải nghiệm xem web trên điện thoại của khách hàng có thể rất tệ (load chậm, form vỡ) hoặc ngược lại (khách bấm gọi từ điện thoại rất dễ).
  * Nếu `CVR Mobile` rất cao (ví dụ: 8%) trong khi máy tính bàn (Desktop) gần như bằng 0%, bạn có thể **giảm giá thầu thiết bị máy tính xuống -80% hoặc -100%** ngay lập tức để dồn toàn bộ tiền cho Mobile mà không cần mò vào menu phân đoạn.

---

#### 📌 Cột 3: Chi Phí Tiêu Hao Thực Tế Hàng Ngày (`Chi Phí / Ngày`)
* **Cách lập công thức:**
  * `Chi phí` / `report_days_count()`
* **Định dạng dữ liệu:** **Tiền tệ (₫)**.
* **Vì sao cần cột này?**
  * Trong kịch bản này, dòng tiền cần được kiểm soát chặt chẽ vì không kiểm soát được trang đích.
  * Bất kể bạn lọc xem dữ liệu 7 ngày, 14 ngày hay 30 ngày, cột này luôn chia đều cho số ngày thực tế trong phạm vi báo cáo. Bạn sẽ biết ngay một từ khóa/nhóm đang "đốt" bao nhiêu tiền mỗi ngày để kịp thời can thiệp, tránh tình trạng ngân sách bị hút cạn vào các từ khóa không sinh lời.

---

#### 📌 Cột 4: Tổng Tỷ Lệ Hiển Thị Bị Mất (`Tổng Mất Hiển Thị`)
* **Cách lập công thức:**
  * `Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (ngân sách)` + `Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (thứ hạng)`
* **Định dạng dữ liệu:** **Phần trăm (%)**.
* **Vì sao cần cột này?**
  * Giúp bạn đo lường **dư địa tăng trưởng**.
  * Nếu một nhóm quảng cáo có **CPA rất rẻ** mà **Tổng Mất Hiển Thị > 40%**, bạn biết ngay đây là "con gà đẻ trứng vàng" đang bị bỏ đói, cần tăng ngay ngân sách để gom hết khách hàng tiềm năng.

---

#### 📌 Cột 5: Cảnh Báo Tình Trạng Bằng Logic IF (`Cảnh Báo CPA`)
* **Cách lập công thức:**
  * Dùng hàm logic điều kiện:
    ```text
    if(Chi phí / Lượt chuyển đổi > [Ngưỡng_CPA_Tối_Đa], "CẦN TỐI ƯU", "HIỆU QUẢ")
    ```
    *(Thay `[Ngưỡng_CPA_Tối_Đa]` bằng mức chi phí tối đa bạn chấp nhận trả cho 1 chuyển đổi, ví dụ: `150000`)*
* **Định dạng dữ liệu:** **Văn bản**.
* **Vì sao cần cột này?**
  * Khi quản lý nhiều chiến dịch/nhóm quảng cáo, bạn không cần phải căng mắt dò từng dòng số. Cột này đóng vai trò như **đèn tín hiệu giao thông (báo đỏ/báo xanh)**, nhìn vào là biết nhóm nào cần tắt ngay, nhóm nào đang sinh lời tốt.

---

### 3. Cách Bố Trí Bảng Cột Đầy Đủ Kết Hợp Giữa Cột Mặc Định & Cột Tùy Chỉnh

Khi đã tạo xong các cột tùy chỉnh ở trên, bạn sắp xếp bảng báo cáo Google Ads theo thứ tự ưu tiên từ trái sang phải như sau:

| STT | Tên Cột | Loại Cột | Mục đích sử dụng |
| :---: | :--- | :---: | :--- |
| **1** | **Chiến dịch / Nhóm quảng cáo** | Mặc định | Định danh đối tượng |
| **2** | **Trạng thái** | Mặc định | Bật / Tắt / Đủ điều kiện |
| **3** | **Cảnh Báo CPA** *(Mới)* | **Tùy chỉnh** | Liếc nhanh: Nhóm nào "HIỆU QUẢ", nhóm nào "CẦN TỐI ƯU" |
| **4** | **Lượt chuyển đổi** | Mặc định | Số lượng đơn vị chuyển đổi ghi nhận được |
| **5** | **CPA Hành Động Chính** *(Mới)* | **Tùy chỉnh** | Chi phí chuẩn cho mỗi cuộc gọi/lead thực tế |
| **6** | **CVR Mobile** *(Mới)* | **Tùy chỉnh** | Hiệu quả chốt khách trên thiết bị di động |
| **7** | **Chi phí** | Mặc định | Tổng ngân sách đã tiêu |
| **8** | **Chi Phí / Ngày** *(Mới)* | **Tùy chỉnh** | Tốc độ tiêu tiền bình quân mỗi ngày |
| **9** | **Lượt nhấp (Clicks)** | Mặc định | Lưu lượng truy cập |
| **10** | **CPC trung bình (Avg. CPC)** | Mặc định | Giá tiền phải trả cho 1 click |
| **11** | **CTR** | Mặc định | Sức hút và độ chuẩn xác của mẫu quảng cáo |
| **12** | **Thị phần hiển thị Tìm kiếm** | Mặc định | Tỷ lệ thâu tóm thị trường |
| **13** | **Tổng Mất Hiển Thị** *(Mới)* | **Tùy chỉnh** | Dư địa thị trường bị bỏ lỡ (để quyết định tăng tiền) |

---

### 4. Quy Trình Vận Hành & Ra Quyết Định Thực Chiến

Với bộ cột trên, quy trình kiểm tra hàng ngày của bạn diễn ra trong **chưa đầy 2 phút**:

1. **Bước 1 (Nhìn Cột 3 - Cảnh Báo CPA):**
   - Thấy hiện chữ **"CẦN TỐI ƯU"** $\rightarrow$ Kiểm tra ngay **Avg. CPC** và mục **Cụm từ tìm kiếm (Search Terms)** để phủ định từ khóa rác hoặc hạ giá thầu. Nếu sau 3 ngày không cải thiện thì tạm dừng nhóm đó.
2. **Bước 2 (Nhìn Cột 6 - CVR Mobile):**
   - Nếu `CVR Mobile` gấp đôi hoặc gấp ba lần máy tính bàn $\rightarrow$ Vào mục *Thiết bị*, đặt điều chỉnh giá thầu cho Máy tính giảm `-50%` hoặc `-100%`.
3. **Bước 3 (Nhìn Cột 5 - CPA & Cột 13 - Tổng Mất Hiển Thị):**
   - Thấy CPA rẻ, nhóm chạy rất hiệu quả nhưng `Tổng Mất Hiển Thị` > 30% $\rightarrow$ Tăng thêm ngân sách ngay lập tức để hút thêm chuyển đổi.
