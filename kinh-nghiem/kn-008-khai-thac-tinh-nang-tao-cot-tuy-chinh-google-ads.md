# [KN-008] Khai Thác Triệt Để Tính Năng "Tạo Cột Tùy Chỉnh" (Custom Columns) Trên Google Ads

---

### 1. Bản Chất Tính Năng "Tạo Cột Tùy Chỉnh" Là Gì?
Trong Google Ads, **Tạo cột tùy chỉnh (Custom Columns)** là công cụ cho phép bạn:
1. **Tự viết công thức toán học (`+`, `-`, `*`, `/`)**: Kết hợp nhiều cột chỉ số có sẵn lại với nhau (tương tự như viết hàm Excel).
2. **Lọc dữ liệu vi mô (Micro-filtering)**: Tách riêng một chỉ số tổng thành các hành vi cụ thể (ví dụ: chỉ tính chuyển đổi của *Nút Gọi*, hoặc chỉ tính chi phí trên *Điện thoại di động*).
3. **Dùng hàm logic & điều kiện (`if`, `>=`, `<`, `and`, `or`)**: Đưa ra cảnh báo trực quan bằng chữ hoặc số (ví dụ: nếu CPA > 200k thì hiển thị cảnh báo, hoặc tính số ngày chạy thực tế `report_days_count()`).

> **Tại sao cần dùng?**
> Báo cáo mặc định của Google Ads chỉ đưa số liệu tổng quát thô. Cột tùy chỉnh giúp bạn **đọc được dữ liệu kinh doanh thực sự ngay trên màn hình quản lý mà không cần xuất Excel để tính toán bằng tay**.

---

### 2. Các Thành Phần Trên Giao Diện Thiết Lập

Dựa vào giao diện tạo cột của Google Ads:

| Thành phần | Ý nghĩa & Quy chuẩn thiết lập |
| :--- | :--- |
| **Chủ sở hữu** | Tài khoản cấp quyền (Tài khoản con hoặc MCC). Giữ mặc định tài khoản hiện tại. |
| **Tên (Bắt buộc)** | Tối đa 40 ký tự. Đặt tên ngắn gọn, có tiền tố gợi nhớ: `[Tên Chỉ Số]` (Ví dụ: `CPA Cuộc Gọi`, `Lợi Nhuận Gộp`, `CTR Mobile`). |
| **Mô tả** | Ghi rõ công thức để cộng sự hoặc người xem báo cáo hiểu cách tính. |
| **Định dạng dữ liệu** | Có 4 loại: **Số (`123`)**, **Số phần trăm (`%`)**, **Tiền tệ (`₫` hoặc `$`)**, hoặc **Văn bản (`abc`)**. Chọn đúng định dạng để Google Ads hiển thị ký tự và làm tròn chuẩn xác. |
| **Nút `+ Cột`** | Chọn các số liệu nền tảng: *Chi phí, Lượt nhấp, Lượt chuyển đổi, Lượt hiển thị,...* |
| **Nút `+ Chức năng` (Hàm)** | Chứa các hàm nâng cao: `if(điều kiện, đúng, sai)`, `max()`, `min()`, `round()`, `report_days_count()` (số ngày trong kỳ báo cáo). |
| **Toán tử `( ) + - * /`** | Các phép tính toán học cơ bản. |

---

### 3. Cách Khai Thác Toàn Bộ Khả Năng (7 Công Thức Thực Chiến)

Dưới đây là các cột tùy chỉnh đắt giá nhất mà các Media Buyer chuyên nghiệp thường tạo:

#### Công thức 1: Tách Riêng CPA Cho Từng Hành Động Cụ Thể (Granular CPA)
- **Vấn đề:** Cột `Chi phí / ch.đổi` mặc định gộp chung tất cả các loại chuyển đổi (mua hàng, điền form, click gọi, tải tài liệu), khiến số liệu bị loãng.
- **Cách làm:**
  - Bấm `+ Cột` $\rightarrow$ Chọn `Chi phí`.
  - Dấu chia `/`.
  - Bấm `+ Cột` $\rightarrow$ Chọn `Lượt chuyển đổi` $\rightarrow$ Nhìn sang bảng bên phải, bấm vào **Hành động chuyển đổi (Conversion action)** $\rightarrow$ Tích chọn DUY NHẤT một hành vi (ví dụ: *Cuộc gọi điện* hoặc *Gửi biểu mẫu*).
- **Tên cột:** `CPA Cuộc Gọi` (Định dạng: **Tiền tệ**).
- **Công thức:**
  ```text
  Chi phí / Lượt chuyển đổi(Hành động chuyển đổi: "Cuộc gọi")
  ```

#### Công thức 2: Tỷ Lệ Chuyển Đổi Trên Thiết Bị Di Động (Mobile CVR)
- **Vấn đề:** Muốn biết trang đích chạy trên Mobile có tối ưu không mà không muốn bấm xem phân đoạn Thiết bị lằng nhằng.
- **Cách làm:**
  - `Lượt chuyển đổi(Thiết bị: Máy tính bảng + Thiết bị di động)` / `Lượt nhấp(Thiết bị: Máy tính bảng + Thiết bị di động)`
- **Tên cột:** `CVR Mobile` (Định dạng: **Phần trăm %**).

#### Công thức 3: Tỷ Lệ Click Rác / Thất Thoát Traffic (Click Discrepancy Rate)
- **Áp dụng khi:** Đo chuyển đổi hoặc đo traffic bằng hệ thống ngoài (Landing Page, CRM).
- **Ý nghĩa:** So sánh lượt Click trả tiền trên Google với Lượt truy cập thực tế vào trang đích.
- **Công thức:**
  ```text
  (Lượt nhấp - Lượt xem trang đích thực tế) / Lượt nhấp
  ```
- **Tên cột:** `% Thất thoát click` (Định dạng: **Phần trăm %**).

#### Công thức 4: Ngân Sách Trung Bình Tiêu Hàng Ngày (Daily Burn Rate)
- **Vấn đề:** Khi chọn xem khoảng thời gian bất kỳ (ví dụ: 14 ngày hoặc 30 ngày qua), muốn biết trung bình mỗi ngày chiến dịch đang ngốn bao nhiêu tiền.
- **Cách làm:**
  - Chọn cột `Chi phí`.
  - Chia cho hàm `report_days_count()` (Số ngày trong phạm vi ngày đang xem).
- **Tên cột:** `Chi Phí/Ngày Thực Tế` (Định dạng: **Tiền tệ**).
- **Công thức:**
  ```text
  Chi phí / report_days_count()
  ```

#### Công thức 5: Lợi Nhuận Gộp Ước Tính (Estimated Gross Profit)
- **Áp dụng khi:** Chạy E-commerce hoặc Lead có giá trị đơn hàng trung bình cố định.
- **Ví dụ:** Mỗi chuyển đổi mang về 500.000₫ doanh thu, biên lợi nhuận ròng là 40% (200.000₫/đơn).
- **Công thức:**
  ```text
  (Lượt chuyển đổi * 200000) - Chi phí
  ```
- **Tên cột:** `Lợi Nhuận Ước Tính` (Định dạng: **Tiền tệ**). Nhìn vào cột này biết ngay chiến dịch nào đang lãi tiền túi thực, chiến dịch nào lỗ.

#### Công thức 6: Tỷ Lệ Hiển Thị Bị Bỏ Lỡ Tổng Hợp (Total Lost Impression Share)
- **Vấn đề:** Muốn biết tổng phần trăm cơ hội tiếp cận khách hàng tiềm năng bị trượt mất (do cả ngân sách yếu lẫn giá thầu/điểm chất lượng thấp).
- **Công thức:**
  ```text
  Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (ngân sách) + Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (thứ hạng)
  ```
- **Tên cột:** `Tổng Tỷ Lệ Mất Hiển Thị` (Định dạng: **Phần trăm %**).

#### Công thức 7: Cảnh Báo Tình Trạng Chiến Dịch Bằng Hàm Điều Kiện (Logic Tag)
- **Tính năng độc đáo:** Dùng định dạng dữ liệu là **Văn bản (Text)** kết hợp hàm `if()`.
- **Ví dụ cảnh báo CPA:** Nếu CPA vượt quá 150.000₫ thì hiện chữ "CẦN TỐI ƯU", ngược lại hiện "ỔN ĐỊNH".
- **Công thức:**
  ```text
  if(Chi phí / Lượt chuyển đổi > 150000, "CẦN TỐI ƯU", "ỔN ĐỊNH")
  ```
- **Tên cột:** `Cảnh Báo CPA` (Định dạng: **Văn bản**).
- **Giá trị thực tế:** Khi quản lý hàng chục chiến dịch, bạn chỉ cần liếc qua cột này để lọc ra các chiến dịch đang cảnh báo đỏ mà không cần đọc từng con số.

---

### 4. Quy Trình 4 Bước Tạo Cột Thực Tế Trên Google Ads

1. **Bước 1:** Tại màn hình quản lý Chiến dịch (Campaigns) hoặc Nhóm quảng cáo, bấm biểu tượng **Cột (Columns)** $\rightarrow$ Chọn **Sửa đổi cột (Modify columns)**.
2. **Bước 2:** Bấm vào mục **+ Cột tùy chỉnh (+ Custom column)** (nằm ở góc trên cùng bên phải).
3. **Bước 3:** Nhập:
   - **Tên:** Ngắn gọn, có định danh rõ ràng.
   - **Mô tả:** Ghi chú cách tính.
   - **Định dạng dữ liệu:** Chọn Số / Phần trăm / Tiền tệ / Văn bản.
   - **Nhập công thức:** Dùng nút `+ Cột` hoặc gõ trực tiếp tên cột, thêm toán tử `+ - * /` hoặc chọn phân đoạn (Segment) bên phải.
4. **Bước 4:** Bấm **Lưu (Save)** $\rightarrow$ Tích chọn cột vừa tạo đưa vào bảng hiển thị và bấm **Áp dụng (Apply)**.

---

### 5. Checklist Kinh Nghiệm & Rào Chắn Tránh Lỗi (Best Practices)

- [ ] **Lỗi chia cho 0:** Nếu một chiến dịch không có chuyển đổi nào (`Lượt chuyển đổi = 0`), công thức `Chi phí / Lượt chuyển đổi` sẽ hiển thị gạch ngang `--` (Google tự xử lý an toàn, không làm hỏng bảng).
- [ ] **Chọn phân đoạn (Filter) đúng cách:** Khi bấm `+ Cột`, hãy luôn chú ý khung bên phải (Phân đoạn theo: *Thiết bị, Mạng, Hành động chuyển đổi*). Đây chính là "vũ khí bí mật" giúp bạn lọc dữ liệu siêu sâu mà cột thường không làm được.
- [ ] **Tái sử dụng cho toàn tài khoản:** Cột tùy chỉnh được tạo ở cấp tài khoản con sẽ xuất hiện ở cả cấp: *Chiến dịch, Nhóm quảng cáo, Từ khóa và Mẫu quảng cáo*. Bạn chỉ cần tạo một lần.
- [ ] **Không lạm dụng quá nhiều cột:** Chỉ tạo những chỉ số phục vụ trực tiếp cho **ra quyết định** (ví dụ: tắt nhóm, tăng ngân sách, hạ giá thầu). Tránh tạo các cột tính toán vô nghĩa làm rối giao diện.
