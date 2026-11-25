# Theo Dõi P&L & Đối Soát Độ Trễ Hoa Hồng Shopee

> **Mã:** `CD-004`  
> **Chủ đề:** Google Ads  
> **Áp dụng:** Tối ưu ngân sách thực tế khi chạy Google Ads kéo đơn Shopee Affiliate.  
> **Tình trạng:** Hoa hồng hiển thị trên Shopee Affiliate Portal luôn bị trễ (delay) từ 24h - 72h và có tỷ lệ hủy đơn/hoàn hàng, dễ gây ảo giác lỗ/lãi ảo.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** google-ads, pnl, shopee-affiliate, doi-soat, roi, checklist

---

## 1. Bản Chất Vấn Đề (Bẫy Lỗ Ảo)

Khi chạy Google Ads cho Shopee, tiền quảng cáo bị trừ theo thời gian thực (real-time), nhưng doanh thu hoa hồng lại về chậm:
1. **Độ trễ ghi nhận (24h - 48h):** Khách click hôm nay nhưng hôm sau đơn mới xuất hiện trong mục *Báo cáo chuyển đổi*.
2. **Độ trễ đối soát (30 - 45 ngày):** Đơn ghi nhận ban đầu chỉ là *Tạm tính*. Sau khi khách nhận hàng và hết thời gian khiếu nại, Shopee mới duyệt đơn *Thực nhận*.
3. **Tỷ lệ hủy/hoàn (10% - 25% tùy ngành hàng):** Thời trang, đồ gia dụng thường có tỷ lệ hoàn cao hơn điện tử/voucher.

> **Quy tắc bất biến:** Không bao giờ tắt chiến dịch chỉ vì hôm nay thấy Cost > Revenue. Luôn đánh giá P&L theo chu kỳ trượt 7 ngày và tính trừ hao tỷ lệ hủy đơn.

---

## 2. Công Thức Tính P&L Thực Chiến

Để biết chắc chắn chiến dịch có lãi hay không, áp dụng công thức sau:

$$Net\_Profit = (Hoa\_hong\_tam\_tinh \times (1 - Ty\_le\_huy)) - Chi\_phi\_Google\_Ads$$

Trong đó:
- **Tỷ lệ hủy an toàn:** Mặc định lấy `15%` nếu chưa có dữ liệu lịch sử ngành hàng.
- **ROI thực nhận:**

$$ROI = \frac{Net\_Profit}{Chi\_phi\_Google\_Ads} \times 100\%$$

| Chỉ số | Vùng Đỏ (Nguy hiểm) | Vùng Vàng (Cần theo dõi) | Vùng Xanh (An toàn scale) |
| :--- | :--- | :--- | :--- |
| **ROI tạm tính** | $< 20\%$ (Gần như chắc chắn lỗ sau khi trừ đơn hủy) | $20\% - 45\%$ (Hòa vốn hoặc lãi mỏng) | $> 45\%$ (Lãi tốt, sẵn sàng tăng ngân sách) |
| **CPA / Đơn** | $>$ Hoa hồng trung bình mỗi đơn | Xấp xỉ $70\% - 85\%$ hoa hồng | $< 60\%$ hoa hồng trung bình |

---

## 3. Quy Trình Đối Soát 3 Bước

### Bước 1: Thu thập số liệu 7 ngày gần nhất
- Vào **Google Ads** $\rightarrow$ Xuất tổng chi phí (*Cost*) theo ngày.
- Vào **Shopee Affiliate Portal** $\rightarrow$ *Báo cáo chuyển đổi* $\rightarrow$ Lọc nguồn theo SubID hoặc GCLID tương ứng với chiến dịch.

### Bước 2: Bù trừ độ trễ
- Loại bỏ 2 ngày gần nhất ra khỏi báo cáo hiệu suất (D-0 và D-1) vì dữ liệu đơn hàng chưa đổ về đủ.
- Lấy khoảng thời gian từ `D-9` đến `D-2` (chu kỳ 7 ngày chuẩn) để tính ROI.

### Bước 3: Cân chỉnh chiến lược giá thầu
- Nếu **ROI > 40%**: Tăng ngân sách chiến dịch thêm 15% - 20% mỗi 3 ngày (không tăng đột ngột quá 30% để tránh thuật toán học lại).
- Nếu **ROI < 15%**: Rà soát ngay các từ khóa tốn tiền mà không ra đơn ở bài `CD-003` và phủ định ngay.

---

## 4. Checklist Đối Soát Định Kỳ Hàng Tuần

Áp dụng checklist này vào mỗi sáng thứ Hai:

- [ ] Xuất file báo cáo chi phí từ Google Ads của tuần trước (Thứ 2 đến Chủ nhật).
- [ ] Xuất báo cáo đơn hàng Shopee Affiliate cùng khoảng thời gian.
- [ ] Lọc bỏ các đơn hàng trạng thái `Đã hủy` hoặc `Gian lận/Bị từ chối`.
- [ ] Tính hoa hồng thực nhận dự kiến với tỷ lệ trừ hao 15%.
- [ ] So sánh `CPA thực tế` với `Hoa hồng trung bình / đơn`.
- [ ] Tắt các nhóm quảng cáo có chi phí vượt quá 3 lần hoa hồng trung bình mà không tạo ra đơn.
- [ ] Cập nhật tệp Offline Conversion (OCI) lên Google Ads nếu chạy thầu tự động theo `CD-002`.
