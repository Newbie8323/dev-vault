# Google Ads Cho Shopee Affiliate

> **Mã:** `CD-002`  
> **Chủ đề:** Affiliate Marketing  
> **Áp dụng:** Tiếp thị liên kết Shopee.  
> **Tình trạng:** Không sửa được web Shopee, nhưng tải ngược được file đơn hàng vào Google Ads (Offline Conversion Import).  
> **Ngày ghi:** 2026-11-23  
> **Tags:** google-ads, shopee-affiliate, offline-conversions, oci

---

## 1. Cách Hoạt Động

Khác với Traveloka, Shopee cho phép lấy báo cáo đơn hàng có mã click (GCLID):

1. Khách bấm quảng cáo $\rightarrow$ Google Ads tạo mã GCLID và gửi sang link Shopee.
2. Khách mua hàng $\rightarrow$ Shopee lưu lại mã GCLID vào đơn.
3. Bạn xuất file đơn từ Shopee $\rightarrow$ Tải lên mục *Công cụ > Lượt chuyển đổi > Tệp tải lên* trên Google Ads.
4. Google Ads nhận diện được từ khóa nào ra đơn và tính chính xác chi phí trên mỗi đơn (CPA).

---

## 2. Cách Đặt Giá Thầu

Chia làm 2 giai đoạn:

| Giai đoạn | Điều kiện | Chiến lược thầu | Cách làm |
| :--- | :--- | :--- | :--- |
| **1. Khởi động** | Dưới 30 đơn/tháng | **Maximize Clicks** (có trần Max CPC) hoặc CPC thủ công | Kéo lượt click giá rẻ. Định kỳ tải file đơn Shopee lên để nuôi dữ liệu. |
| **2. Tự động** | Từ 30 đơn/tháng trở lên | **Maximize Conversions** hoặc **Target CPA** | Máy học đã hiểu hành vi khách mua hàng, thuật toán sẽ tự tối ưu để ra nhiều đơn nhất. |

> ⚠️ Không bật Target CPA khi tài khoản chưa đủ 30 đơn. Thuật toán thiếu dữ liệu sẽ cắn tiền lung tung hoặc không tiêu được ngân sách.

---

## 3. Phân Biệt 2 Cột Chuyển Đổi

- **Lượt chuyển đổi (Mặc định):** Đơn được tính về ngày khách bấm vào link. Dùng để xem từ khóa nào hiệu quả và để máy học tối ưu.
- **Conversions (by conv. time):** Đơn được tính vào ngày khách đặt hàng. Dùng để đối soát số lượng đơn trong ngày với báo cáo Shopee.

---

## 4. Bảng Cột Cần Xem Trên Google Ads

Tạo nhóm cột đặt tên `Shopee-OCI` gồm:
1. `Chiến dịch / Nhóm quảng cáo`
2. `Trạng thái`
3. `Lượt chuyển đổi` - Tổng đơn hàng Shopee đã tải lên.
4. `Chi phí / lượt chuyển đổi` (CPA) - Chi phí cho 1 đơn hàng.
5. `Tỷ lệ chuyển đổi` (CVR) - Tỷ lệ ra đơn.
6. `Conversions (by conv. time)` - Đơn theo ngày mua để đối soát.
7. `Chi phí` - Tổng tiền đã tiêu.
8. `Lượt nhấp` - Số lượt click.
9. `CPC trung bình` - Giá trung bình 1 click.
10. `Search lost IS (budget)` - Mất hiển thị do thiếu tiền. Nếu CPA đang rẻ mà cột này $> 30\%$, hãy tăng thêm ngân sách.
11. `Search lost IS (rank)` - Mất hiển thị do thứ hạng.

---

## 5. Cột Tùy Chỉnh Nên Tạo

1. **CPA Đơn Shopee:**
   - Công thức: `Chi phí / Lượt chuyển đổi` (lọc đúng hành động chuyển đổi Shopee).
   - Định dạng: Tiền tệ.
2. **Tỷ lệ chuyển đổi Mobile:**
   - Công thức: `Lượt chuyển đổi (Mobile) / Lượt nhấp (Mobile)`.
   - Định dạng: Phần trăm.
   - Hầu hết khách mua Shopee qua điện thoại, kiểm tra cột này để biết link vào app có mượt không.
3. **Chi phí / Ngày:**
   - Công thức: `Chi phí / report_days_count()`.
   - Định dạng: Tiền tệ.
4. **Cảnh báo lỗ đơn hàng:**
   - Công thức: `if(Chi phí / Lượt chuyển đổi > [Hoa_Hồng_Trung_Bình], "LỖ", "LÃI")`.
   - Định dạng: Văn bản.

---

## 6. Việc Cần Làm Mỗi Ngày

1. Xuất file đơn từ Shopee và tải lên Google Ads (2-3 ngày một lần hoặc hàng ngày).
2. Kiểm tra cột CPA: Nếu nhóm nào chi phí/đơn cao hơn hoa hồng nhận được $\rightarrow$ Hạ Max CPC hoặc phủ định từ khóa không liên quan.
3. Nếu nhóm nào ra đơn lãi đều và cột *Mất do ngân sách* cao $\rightarrow$ Tăng thêm ngân sách để lấy thêm đơn.
