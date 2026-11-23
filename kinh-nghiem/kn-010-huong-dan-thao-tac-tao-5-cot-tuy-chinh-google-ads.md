# [KN-010] Hướng Dẫn Từng Bước Thiết Lập 5 Cột Tùy Chỉnh Trên Giao Diện Google Ads

---

### 1. Bản Đồ Vị Trí Các Ô Nhập Liệu (Dựa Theo Ảnh Giao Diện)

Dựa chính xác vào màn hình **Tạo cột tùy chỉnh** bạn đang mở:

```
+--------------------------------------------------------------------------------------------------------+
| Tạo cột tùy chỉnh                                                                                      |
|                                                                                                        |
| Chủ sở hữu: [ Channelsale - AFF - Cuong (314-315-7209) ]                                               |
|                                                                                                        |
| [ Ô 1: Tên* (0/40) ]       [ Ô 2: Mô tả (không bắt buộc) (0/180) ]       [ Ô 3: Định dạng dữ liệu ]     |
| --------------------       -------------------------------------       --------------------------     |
|                                                                                                        |
| [+ Cột]   [+ Chức năng]   (   )   +   -   *   /                        [ Hình ảnh ]   [</> Văn bản ]    |
| -----------------------------------------------------------------------------------------------------  |
| [ KHUNG LỚN 4: Vùng soạn thảo công thức ]                                                              |
| "Để lập một công thức, hãy thêm cột và hàm hoặc bắt đầu nhập"                                          |
|                                                                                                        |
|                                                                            [ Hủy ]       [ Nút 5: Lưu ]|
+--------------------------------------------------------------------------------------------------------+
```

* **Ô 1 (`Tên*`):** Nhập tên hiển thị trên bảng cột.
* **Ô 2 (`Mô tả`):** Nhập giải thích cách tính để sau này nhìn lại không bị quên.
* **Ô 3 (`Định dạng dữ liệu`):** Bấm mũi tên xổ xuống, chọn 1 trong 4 loại: **Tiền tệ**, **Số phần trăm**, **Số**, hoặc **Văn bản**.
* **Khung lớn 4 (Vùng soạn thảo):** Nơi chèn các cột chỉ số, chọn bộ lọc phân đoạn bên phải, và gõ phép tính.
* **Nút 5 (`Lưu`):** Nằm ở góc dưới cùng bên phải.

---

### 2. Hướng Dẫn Chi Tiết Nhập Gì Vào Đâu Cho Từng Cột

---

#### 🟢 CỘT 1: `CPA Hành Động Chính` (Ví dụ: CPA Cuộc Gọi)

* **Ô 1 - Tên:** Nhập `CPA Cuộc Gọi` *(hoặc `CPA Lead` tùy theo tên hành động bạn đo)*
* **Ô 2 - Mô tả:** Nhập `Chi phí thực tế cho mỗi cuộc gọi ghi nhận`
* **Ô 3 - Định dạng dữ liệu:** Chọn **Tiền tệ** (biểu tượng `₫` hoặc `$`)
* **Khung 4 - Nhập công thức (Làm theo đúng 4 bước):**
  1. Bấm vào nút xanh **`+ Cột`** $\rightarrow$ Tìm và bấm chọn **`Chi phí`**.
  2. Bấm vào biểu tượng dấu chia **`/`** trên thanh công cụ.
  3. Bấm tiếp vào nút xanh **`+ Cột`** $\rightarrow$ Tìm và bấm chọn **`Lượt chuyển đổi`**.
  4. **Bước quan trọng nhất:** Ngay sau khi chọn `Lượt chuyển đổi`, một bảng phân đoạn màu trắng sẽ hiện ra ở phía bên phải.
     - Tìm mục **Hành động chuyển đổi** (Conversion action).
     - Tích chọn DUY NHẤT hành động bạn đo lường (ví dụ: *Cuộc gọi từ quảng cáo* hoặc *Tên hành động chuyển đổi ngoại vi của bạn*).
* **Nút 5:** Bấm **Lưu**.

---

#### 🟢 CỘT 2: `CVR Mobile` (Tỷ Lệ Chuyển Đổi Trên Điện Thoại)

* **Ô 1 - Tên:** Nhập `CVR Mobile`
* **Ô 2 - Mô tả:** Nhập `Tỷ lệ chuyển đổi riêng của khách dùng điện thoại`
* **Ô 3 - Định dạng dữ liệu:** Chọn **Số phần trăm** (biểu tượng `%`)
* **Khung 4 - Nhập công thức:**
  1. Bấm vào nút xanh **`+ Cột`** $\rightarrow$ Chọn **`Lượt chuyển đổi`**.
  2. Ở bảng phân đoạn bên phải $\rightarrow$ Bấm vào mục **Thiết bị** $\rightarrow$ Tích chọn **Điện thoại di động**.
  3. Bấm biểu tượng dấu chia **`/`**.
  4. Bấm tiếp nút xanh **`+ Cột`** $\rightarrow$ Chọn **`Lượt nhấp`**.
  5. Ở bảng phân đoạn bên phải $\rightarrow$ Bấm vào mục **Thiết bị** $\rightarrow$ Tích chọn **Điện thoại di động**.
* **Nút 5:** Bấm **Lưu**.

---

#### 🟢 CỘT 3: `Chi Phí / Ngày` (Mức Tiêu Tiền Trung Bình Mỗi Ngày)

* **Ô 1 - Tên:** Nhập `Chi Phí / Ngày`
* **Ô 2 - Mô tả:** Nhập `Tốc độ tiêu ngân sách thực tế mỗi ngày`
* **Ô 3 - Định dạng dữ liệu:** Chọn **Tiền tệ** (biểu tượng `₫` hoặc `$`)
* **Khung 4 - Nhập công thức:**
  1. Bấm vào nút xanh **`+ Cột`** $\rightarrow$ Chọn **`Chi phí`**.
  2. Bấm biểu tượng dấu chia **`/`**.
  3. Bấm vào nút xanh **`+ Chức năng`** $\rightarrow$ Cuộn tìm và bấm chọn hàm **`report_days_count()`** *(hoặc gõ trực tiếp chữ `report_days_count()` vào khung soạn thảo)*.
* **Nút 5:** Bấm **Lưu**.

---

#### 🟢 CỘT 4: `Tổng Mất Hiển Thị` (Tổng Cơ Hội Bị Bỏ Lỡ Ngoài Thị Trường)

* **Ô 1 - Tên:** Nhập `Tổng Mất Hiển Thị`
* **Ô 2 - Mô tả:** Nhập `Tổng % thị phần tìm kiếm bị trượt do thiếu tiền hoặc thứ hạng thấp`
* **Ô 3 - Định dạng dữ liệu:** Chọn **Số phần trăm** (biểu tượng `%`)
* **Khung 4 - Nhập công thức:**
  1. Bấm vào nút xanh **`+ Cột`** $\rightarrow$ Tìm và chọn **`Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (ngân sách)`**.
  2. Bấm biểu tượng dấu cộng **`+`**.
  3. Bấm tiếp nút xanh **`+ Cột`** $\rightarrow$ Tìm và chọn **`Tỷ lệ hiển thị bị mất trên mạng Tìm kiếm (thứ hạng)`**.
* **Nút 5:** Bấm **Lưu**.

---

#### 🟢 CỘT 5: `Cảnh Báo CPA` (Gắn Nhãn Tự Động Bằng Chữ)

* **Ô 1 - Tên:** Nhập `Cảnh Báo CPA`
* **Ô 2 - Mô tả:** Nhập `Cảnh báo chiến dịch có CPA vượt ngưỡng an toàn`
* **Ô 3 - Định dạng dữ liệu:** Bấm chọn **Văn bản** *(Bắt buộc phải chọn Văn bản để trả về chữ)*.
* **Khung 4 - Nhập công thức:**
  - Nhập trực tiếp dòng lệnh sau vào khung trắng *(Bạn có thể sửa số `150000` thành mức giá CPA tối đa bạn chấp nhận được)*:
  ```text
  if(Chi phí / Lượt chuyển đổi > 150000, "CẦN TỐI ƯU", "HIỆU QUẢ")
  ```
  *(Cách dùng nút nếu không muốn gõ tay: Bấm `+ Chức năng` $\rightarrow$ Chọn `if()` $\rightarrow$ Điền vế đầu là `Chi phí / Lượt chuyển đổi > 150000` $\rightarrow$ Điền giá trị nếu đúng là `"CẦN TỐI ƯU"` $\rightarrow$ Điền giá trị nếu sai là `"HIỆU QUẢ"`).*
* **Nút 5:** Bấm **Lưu**.

---

### 3. Bước Cuối Cùng: Đưa 5 Cột Này Ra Màn Hình Báo Cáo

Sau khi bấm **Lưu** xong cả 5 cột:
1. Bạn sẽ quay trở lại màn hình danh sách **Sửa đổi cột (Modify columns)**.
2. Tìm đến mục **Cột tùy chỉnh của bạn (Your custom columns)** ở danh sách bên trái.
3. Tích chọn cả 5 cột vừa tạo.
4. Ở cột xem trước bên phải, dùng chuột kéo 5 cột này lên vị trí mong muốn (như bảng thứ tự ở bài **KN-009**).
5. Ở góc dưới cùng bên trái, tích vào ô **Lưu bộ cột của bạn** $\rightarrow$ Đặt tên là `[No-Web] Có Chuyển Đổi` $\rightarrow$ Bấm **Áp dụng (Apply)**.
