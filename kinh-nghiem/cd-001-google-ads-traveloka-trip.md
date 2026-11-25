# Google Ads Cho Traveloka & Trip.com

> **Mã:** `CD-001`  
> **Chủ đề:** Google Ads & Tracking  
> **Áp dụng:** Traveloka, Trip.com, Agoda, Booking.  
> **Tình trạng:** Web đối tác, không đo được chuyển đổi về Google Ads.  
> **Ngày ghi:** 2026-11-23  
> **Tags:** google-ads, traveloka, trip-com, blackbox

---

## 1. Nguyên Tắc Cốt Lõi

Google Ads không nhận được dữ liệu đặt vé hay đặt phòng. Cột `Lượt chuyển đổi` sẽ luôn bằng 0.

Chỉ tập trung vào 2 việc:
- Kéo đúng người có nhu cầu mua vé hoặc đặt phòng.
- Giữ giá click (CPC) thấp hơn mức hoa hồng nhận được.

---

## 2. Cách Đặt Giá Thầu & Từ Khóa

### Giá thầu
- **Dùng:** Maximize Clicks (có đặt trần Max CPC) hoặc CPC thủ công.
- **Cấm:** Target CPA, Maximize Conversions, Target ROAS. Không có data chuyển đổi, thuật toán sẽ tăng giá thầu vô tội vạ.

### Từ khóa
- Chỉ dùng từ khóa **cụm từ (`"..."`)** và **chính xác (`[...]`)**. Bỏ hoàn toàn Broad match.
- **Phủ định ngay:** *kinh nghiệm, review, hình ảnh, có nên, ở đâu, lừa đảo, tuyển dụng, tổng đài, số điện thoại*.
- **Mẫu quảng cáo:** Ghi thẳng giá và hành động để lọc click tò mò.
  - Ví dụ: *"Vé máy bay Hà Nội - Đà Nẵng từ 699K"*, *"Đặt phòng khách sạn Đà Lạt giảm 30%"*.

---

## 3. Bảng Cột Cần Xem Trên Google Ads

Tạo nhóm cột đặt tên `Traveloka/Trip` gồm:
1. `Chiến dịch / Nhóm quảng cáo`
2. `Trạng thái`
3. `Chi phí` (Cost) - Kiểm soát ngân sách.
4. `Lượt nhấp` (Clicks) - Số khách bấm vào.
5. `CPC trung bình` (Avg. CPC) - Giá trung bình 1 click.
6. `CTR` - Đo độ khớp giữa từ khóa và mẫu tin.
7. `Search lost IS (budget)` - Mất hiển thị do thiếu tiền.
8. `Search lost IS (rank)` - Mất hiển thị do thứ hạng/giá thầu thấp.

> Ẩn toàn bộ các cột: `Lượt chuyển đổi`, `Chi phí / chuyển đổi`, `Tỷ lệ chuyển đổi`.

---

## 4. Công Thức Tính Giá Click Tối Đa (Max CPC)

$$\text{Max CPC} = \text{Hoa hồng 1 đơn} \times \text{Tỷ lệ chốt đơn (CVR)}$$

*Ví dụ:* 
- Hoa hồng 1 vé Traveloka: 50.000đ.
- Cứ 100 click thì có 2 người mua (CVR = 2%).
- $\text{Max CPC} = 50.000 \times 2\% = 1.000đ$.
- Đặt trần giá thầu trên Google Ads không quá **1.000đ/click**. Nếu CPC thực tế vọt lên 1.500đ thì chắc chắn lỗ.

---

## 5. Cột Tùy Chỉnh Nên Tạo

1. **Chi phí / Ngày:**
   - Công thức: `Chi phí / report_days_count()`
   - Định dạng: Tiền tệ.
2. **Cảnh báo giá click cao:**
   - Công thức: `if(Avg. CPC > 1000, "GIẢM GIÁ THẦU", "OK")`
   - Định dạng: Văn bản.
3. **Tổng mất hiển thị:**
   - Công thức: `Search lost IS (budget) + Search lost IS (rank)`
   - Định dạng: Phần trăm.

---

## 6. Việc Cần Làm Mỗi Ngày

1. Mở mục **Cụm từ tìm kiếm** (Search terms): Thấy từ khóa nào không mang lại ý định mua thì bấm phủ định ngay.
2. Nhìn cột **Cảnh báo giá click cao**: Nhóm nào báo `GIẢM GIÁ THẦU` thì hạ Max CPC xuống.
3. Đối soát cuối tuần: Lấy tổng tiền hoa hồng trên Traveloka trừ đi tổng tiền chi trên Google Ads để tính lãi/lỗ.
