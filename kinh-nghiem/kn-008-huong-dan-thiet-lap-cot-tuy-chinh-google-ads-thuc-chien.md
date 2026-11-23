# Hướng Dẫn Thực Chiến: Thiết Lập Cột Tùy Chỉnh Google Ads (Dành Cho Dự Án Không Can Thiệp Website)

> **Mã tài liệu:** `KN-008`  
> **Chuyên mục:** Kinh nghiệm / Google Ads / Reporting  
> **Ngữ cảnh áp dụng:** Chiến dịch Google Ads chạy về trang đích không có quyền chỉnh sửa code/UI web (Affiliate, Black-box Landing Page, hệ thống đối tác). Ghi nhận chuyển đổi độc lập (cuộc gọi, form, CRM ngoài, đơn hàng).

---

## 1. Bản Chất Tính Năng Cột Tùy Chỉnh (Custom Columns)

Cột tùy chỉnh trong Google Ads không chỉ là phép chia/nhân số học đơn giản, mà là một công cụ lập trình biểu thức dữ liệu nhẹ (lightweight BI) ngay trên bảng báo cáo:

- **Bộ lọc phân đoạn độc lập (Segment Micro-filtering):** Lọc riêng một chỉ số con (ví dụ: chỉ tính lượt click trên Mobile, hoặc chỉ tính chuyển đổi của 1 hành động duy nhất) mà không làm ảnh hưởng đến các cột khác trên báo cáo.
- **Biểu thức logic điều kiện (`if`):** Gán nhãn trạng thái cảnh báo tự động bằng văn bản (ví dụ: `if(CPA > 150000, "CẢNH BÁO", "OK")`).
- **Hàm thời gian động (`report_days_count()`):** Lấy tổng chi phí hoặc lượt click chia cho chính xác số ngày trong dải ngày đang xem báo cáo (tránh nhầm lẫn do chia cố định cho 7 hay 30 ngày).
- **Cơ chế an toàn mẫu số 0:** Nếu chuyển đổi bằng 0, công thức `Chi phí / Lượt chuyển đổi` tự động trả về `--`, không bị lỗi vỡ bảng báo cáo.

---

## 2. Bộ 5 Cột Tùy Chỉnh Thực Chiến (Không Can Thiệp Web)

Khi không xem được hành vi on-page (scroll, time on site, bounce rate), 5 cột này giúp tối ưu toàn diện từ hiệu quả chuyển đổi, thiết bị, ngân sách cho đến tỷ lệ hiển thị:

| STT | Tên cột hiển thị | Định dạng dữ liệu | Công thức & Cách lọc | Mục đích sử dụng |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **CPA Chuyển Đổi Thực** | Tiền tệ (`đ` / `$`) | `Chi phí` / `Lượt chuyển đổi` *(Lọc phân đoạn: Conversion action hoặc Source nếu có nhiều loại)* | Biết chi phí thực tế cho mỗi kết quả (form, đơn, cuộc gọi), loại bỏ các chuyển đổi phụ rác. |
| **2** | **CVR Mobile** | Phần trăm (`%`) | `Lượt chuyển đổi` (Lọc Device: Mobile) / `Lượt nhấp` (Lọc Device: Mobile) | Đánh giá độ mượt của trang đích trên di động. Nếu CVR Mobile thấp bất thường => chỉnh tăng/giảm giá thầu thiết bị. |
| **3** | **Chi Phí / Ngày** | Tiền tệ (`đ` / `$`) | `Chi phí` / `report_days_count()` | Kiểm soát tốc độ đốt tiền thực tế của chiến dịch theo dải ngày xem, tránh tình trạng hết ngân sách sớm. |
| **4** | **Tổng Mất Hiển Thị** | Phần trăm (`%`) | `Tỷ lệ hiển thị bị mất trên Mạng tìm kiếm (ngân sách)` + `Tỷ lệ hiển thị bị mất trên Mạng tìm kiếm (thứ hạng)` | Xác định nguyên nhân chiến dịch không cắn được thêm volume: do thiếu tiền (ngân sách) hay do giá thầu/điểm chất lượng (thứ hạng). |
| **5** | **Cảnh Báo CPA** | Văn bản (`Text`) | `if(Chi phí / Lượt chuyển đổi > [Ngưỡng_Lỗ], "VƯỢT TRẦN", "AN TOÀN")` | Nhận diện ngay nhóm quảng cáo hoặc từ khóa đang đốt tiền lỗ để tắt hoặc hạ giá thầu lập tức. |

*(Tùy chọn bổ sung cho E-commerce/Bán hàng có doanh thu: Cột **ROAS Thực Tế** = `Giá trị chuyển đổi / Chi phí`, định dạng Số).*

---

## 3. Hướng Dẫn Thao Tác Tạo Cột Click-by-Click

```
Giao diện chiến dịch -> [Cột] -> [Sửa đổi cột] -> Kéo xuống dưới cùng: [+ Cột tùy chỉnh]
```

### Các bước điền cụ thể trên form tạo cột:

1. **Ô Tên:** Đặt ngắn gọn, dễ nhìn trên bảng (ví dụ: `CPA Thực`, `CVR Mobile`).
2. **Ô Mô tả:** Ghi chú công thức hoặc ngưỡng cảnh báo để đồng đội hoặc sau này đọc lại dễ hiểu.
3. **Định dạng dữ liệu:** Chọn đúng loại:
   - `Tiền tệ` cho CPA, Chi phí / ngày.
   - `Phần trăm (%)` cho CVR, Tỷ lệ hiển thị mất.
   - `Văn bản` cho các hàm cảnh báo `if()`.
4. **Khung công thức & Bộ lọc bên phải:**
   - Bấm nút **`+ Cột`** màu xanh để chọn chỉ số cơ sở (`Chi phí`, `Lượt chuyển đổi`, `Lượt nhấp`...).
   - Bấm vào tên chỉ số vừa chèn trong khung soạn thảo để mở bảng phân đoạn bên phải (Lọc theo `Device` cho Mobile, hoặc `Conversion action`).
   - Sử dụng các toán tử `+`, `-`, `*`, `/` trên thanh công cụ hoặc gõ trực tiếp từ bàn phím.
5. **Lưu:** Bấm nút **Lưu** góc dưới bên phải, tích chọn cột mới tạo và bấm **Áp dụng** (nên bấm "Lưu nhóm cột này" để làm preset xem hàng ngày).

---

## 4. Xử Lý Các Thắc Mắc & Tình Huống Thực Tế

### Tình huống 1: Mở bộ lọc không thấy dòng `Conversion action`?
- **Nguyên nhân:** Danh sách bên phải có thanh cuộn dọc (scroll) hoặc dùng giao diện tiếng Anh. Dòng `Conversion action` nằm ở dưới các mục `Phạm vi ngày`, `Conversion source`, `Device`, `Top vs. Other`.
- **Cách khắc phục:**
  1. Gõ thẳng chữ `action` hoặc `chuyển đổi` vào ô kính lúp `Tìm kiếm` ngay trên cùng của cột phân đoạn.
  2. Kéo con trỏ chuột xuống dưới mục `Top vs. Other` sẽ thấy mục `Conversion action`.
  3. **Lưu ý đặc biệt:** Nếu tài khoản của bạn chỉ cài **duy nhất 1 hành động chuyển đổi chính** (ví dụ chỉ có 1 webhook nhận đơn hoặc 1 mã đo), bạn **không cần lọc phân đoạn**. Công thức mặc định `Chi phí / Lượt chuyển đổi` đã phản ánh chính xác 100% CPA của hành động đó.

### Tình huống 2: Đo chuyển đổi dạng Form / Đơn hàng / CRM ngoài (không phải cuộc gọi)
- Các công thức trên hoàn toàn giữ nguyên giá trị, chỉ thay đổi tên gọi hiển thị (`CPA Đơn Hàng`, `CPA Lead`) để đúng ngữ nghĩa quản trị.
- Nếu có đổ được doanh thu về tài khoản Google Ads, hãy tạo thêm cột `ROAS = Giá trị chuyển đổi / Chi phí`.

---

## 5. Quy Trình 2 Phút Soát Chiến Dịch Hàng Ngày Với Bảng Cột Này

1. **Xem Cảnh Báo CPA:** Quét mắt qua cột text. Nếu thấy dòng `VƯỢT TRẦN` ở nhóm nào, click vào xem từ khóa bên trong để hạ giá thầu hoặc phủ định từ khóa rác.
2. **So sánh CVR Mobile:** Kiểm tra tỷ lệ chuyển đổi trên Mobile. Nếu CVR Mobile thấp hơn 50% so với CVR chung, giảm giá thầu thiết bị di động (`-20%` đến `-40%`).
3. **Soát Chi Phí / Ngày:** Kiểm tra ngân sách có đang bị cắn quá nhanh so với kế hoạch tháng không.
4. **Kiểm tra Tổng Mất Hiển Thị:**
   - Nếu mất do *Ngân sách* > 30%: Chiến dịch đang hiệu quả mà thiếu tiền => Cân nhắc bơm thêm ngân sách.
   - Nếu mất do *Thứ hạng* > 30%: Điểm chất lượng thấp hoặc giá thầu CPC tối đa quá thấp => Tối ưu lại mẫu quảng cáo, từ khóa.
