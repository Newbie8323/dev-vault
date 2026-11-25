# Các Chỉ Số Cốt Lõi Trong Google Ads & Cách Áp Dụng Thực Tế

> **Mã:** `HH-002`  
> **Chủ đề:** Google Ads  
> **Áp dụng:** Đọc hiểu bản chất toán học, ý nghĩa vận hành và ranh giới áp dụng của các chỉ số trên Google Ads.  
> **Mục tiêu:** Nắm vững định nghĩa chuẩn để không nhìn nhầm số liệu và biết chỉ số nào dùng cho mục đích nào.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** google-ads, hoc-hoi, metrics, ctr, cpc, cpa, impression-share, roas

---

## 1. Bản Đồ Tổng Quan Các Nhóm Chỉ Số

Hệ thống chỉ số Google Ads được chia làm 4 tầng bậc từ ngoài vào trong:

```
┌───────────────────────────────────────────────────────────────┐
│ 1. TẦNG HIỂN THỊ (Reach)       : Impressions, Impression Share│
│ 2. TẦNG TƯƠNG TÁC (Traffic)    : Clicks, CTR, CPC, Cost       │
│ 3. TẦNG CHẤT LƯỢNG (Quality)   : Quality Score (Ad, LP, CTR)  │
│ 4. TẦNG HIỆU QUẢ (Performance) : Conversions, CVR, CPA, ROAS  │
└───────────────────────────────────────────────────────────────┘
```

---

## 2. Định Nghĩa Chi Tiết & Bản Chất Từng Chỉ Số

### 2.1. Nhóm 1: Tầng Hiển Thị & Mức Độ Phủ (Reach & Share)

| Chỉ số | Ký hiệu / Công thức | Bản chất kỹ thuật | Cách áp dụng thực tế |
| :--- | :--- | :--- | :--- |
| **Lượt hiển thị (Impressions)** | `Impr` | Số lần quảng cáo được tải và xuất hiện trên màn hình người dùng khi có người tìm kiếm. | Dùng để đo dung lượng thị trường và độ lớn nhu cầu của từ khóa. |
| **Tỷ lệ hiển thị tìm kiếm** | `Search IS` = $\frac{\text{Lượt hiển thị thực tế}}{\text{Tổng hiển thị đủ điều kiện}}$ | Quảng cáo chiếm được bao nhiêu % trong tổng số lượt tìm kiếm mà thị trường đang có. | **Đo độ phủ thị trường.** Nếu IS = 80%, nghĩa là bạn đã vét gần hết khách; muốn tăng thêm đơn phải mở rộng từ khóa mới. |
| **Mất hiển thị do ngân sách** | `Search Lost IS (budget)` | Tỷ lệ quảng cáo bị Google ngắt hiển thị trong ngày vì chiến dịch hết ngân sách sớm. | **Áp dụng để cấp tiền:** Nếu chỉ số này $> 20\%$ và chiến dịch đang có lãi $\rightarrow$ Tăng thêm ngân sách hàng ngày. |
| **Mất hiển thị do thứ hạng** | `Search Lost IS (rank)` | Tỷ lệ bị trượt hiển thị do Ad Rank thấp (Điểm chất lượng kém hoặc Đặt giá thầu Max CPC quá thấp). | **Áp dụng để tối ưu:** Nếu chỉ số này cao $\rightarrow$ Tăng Max CPC hoặc sửa mẫu quảng cáo / trang đích để kéo Quality Score lên. |

---

### 2.2. Nhóm 2: Tầng Lưu Lượng & Chi Phí (Traffic & Cost)

| Chỉ số | Ký hiệu / Công thức | Bản chất kỹ thuật | Cách áp dụng thực tế |
| :--- | :--- | :--- | :--- |
| **Lượt nhấp (Clicks)** | `Clicks` | Số lần người dùng bấm vào mẫu quảng cáo để chuyển hướng về trang đích. | Đo lưu lượng truy cập thực tế đổ về website hoặc link affiliate. |
| **Tỷ lệ nhấp (Click-Through Rate)** | $\text{CTR} = \frac{\text{Clicks}}{\text{Impr}} \times 100\%$ | Tỷ lệ người nhìn thấy quảng cáo quyết định bấm vào xem. | **Đo độ hấp dẫn của mẫu quảng cáo:**<br>- Mạng Tìm kiếm chuẩn: CTR từ $5\% - 12\%$ là tốt.<br>- CTR $< 3\%$: Tiêu đề chưa khớp với từ khóa tìm kiếm hoặc thông điệp quá chán. |
| **Giá mỗi lượt nhấp trung bình** | $\text{Avg. CPC} = \frac{\text{Cost}}{\text{Clicks}}$ | Số tiền trung bình bạn phải trả cho Google trên mỗi một lần khách bấm vào link. | **Kiểm soát dòng tiền:** Phải luôn giữ Avg. CPC thấp hơn biên lợi nhuận kỳ vọng của 1 click. |
| **Chi phí (Cost)** | $\text{Cost} = \sum \text{CPC thực tế}$ | Tổng số tiền Google đã trừ vào thẻ ngân sách của bạn trong kỳ báo cáo. | Dùng để theo dõi tốc độ tiêu tiền trong ngày/tháng so với hạn mức ngân sách cho phép. |

---

### 2.3. Nhóm 3: Tầng Chất Lượng (Quality Signals)

| Chỉ số | Thang điểm | Bản chất kỹ thuật | Cách áp dụng thực tế |
| :--- | :--- | :--- | :--- |
| **Điểm chất lượng (Quality Score)** | `QS` (1 đến 10) | Đánh giá tổng hợp của Google về mức độ phù hợp giữa: *Từ khóa $\rightarrow$ Mẫu quảng cáo $\rightarrow$ Trang đích*. | **Giảm giá click:** Điểm QS càng cao (8-10/10), Google càng ưu tiên hiển thị ở vị trí top với giá CPC rẻ hơn đối thủ. |
| **Độ liên quan của quảng cáo (Ad Relevance)** | Dưới TB / TB / Trên TB | Mẫu quảng cáo viết ra có khớp với từ ngữ người dùng gõ vào ô tìm kiếm hay không. | Nếu *Dưới trung bình*: Nhét thêm từ khóa chính xác vào Dòng tiêu đề 1 và 2. |
| **Trải nghiệm trang đích (Landing Page Exp.)** | Dưới TB / TB / Trên TB | Trang đích tải có nhanh không, nội dung trên trang có chứa từ khóa quảng cáo không, có lừa đảo không. | Nếu *Dưới trung bình*: Tối ưu tốc độ tải web, đồng bộ tiêu đề trang web khớp với mẫu quảng cáo. |
| **CTR dự kiến (Expected CTR)** | Dưới TB / TB / Trên TB | Thuật toán đoán khả năng người dùng sẽ bấm vào quảng cáo của bạn dựa trên dữ liệu lịch sử. | Viết lại tiêu đề gây tò mò, nhấn mạnh ưu đãi cụ thể (giảm giá, số hotline, freeship). |

---

### 2.4. Nhóm 4: Tầng Chuyển Đổi & Hiệu Quả Kinh Doanh (Conversions & ROI)

| Chỉ số | Ký hiệu / Công thức | Bản chất kỹ thuật | Cách áp dụng thực tế |
| :--- | :--- | :--- | :--- |
| **Lượt chuyển đổi (Conversions)** | `Conv` | Số lượng hành động có giá trị được hoàn thành (mua hàng, điền form, gọi điện, ra đơn hàng affiliate). | **Mục tiêu tối thượng của chiến dịch.** Căn cứ để thuật toán Smart Bidding tự động tối ưu. |
| **Tỷ lệ chuyển đổi (Conversion Rate)** | `CVR` = $\frac{\text{Conv}}{\text{Clicks}} \times 100\%$ | Cứ 100 người bấm vào web thì có bao nhiêu người thực sự mua hàng. | **Đo sức mạnh trang đích:** Đo lường độ hấp dẫn của sản phẩm, giá bán và độ uy tín của website. |
| **Chi phí / Lượt chuyển đổi (CPA)** | `Cost / Conv` = $\frac{\text{Cost}}{\text{Conv}}$ | Bạn phải bỏ ra bao nhiêu tiền quảng cáo để mang về được 1 đơn hàng thành công. | **Đo độ lời/lỗ trực tiếp:**<br>- Nếu CPA $<$ Lợi nhuận/đơn $\rightarrow$ Có lãi.<br>- Nếu CPA $>$ Lợi nhuận/đơn $\rightarrow$ Lỗ, cần cắt giảm từ khóa ngay. |
| **Tỷ suất lợi nhuận trên chi tiêu quảng cáo (ROAS)** | `Conv. Value / Cost` = $\frac{\text{Tổng doanh thu}}{\text{Chi phí Ads}}$ | Mỗi 1 đồng nạp vào Google mang về bao nhiêu đồng doanh thu (Ví dụ: ROAS = 4 nghĩa là 1 đồng sinh ra 4 đồng). | Áp dụng cho các ngành bán lẻ, thương mại điện tử có giá trị giỏ hàng chênh lệch lớn giữa các đơn. |

---

## 3. Bản Đồ So Sánh Ranh Giới: Phân Biệt Các Chỉ Số Dễ Nhầm Lẫn

### 3.1. `Search Lost IS (budget)` vs. `Search Lost IS (rank)`
- Cả 2 đều nói lên lý do quảng cáo **bị mất lượt hiển thị vào tay đối thủ**.
- **Mất do budget:** Do **ví tiền của bạn hết sớm** $\rightarrow$ Cách khắc phục: Chỉ cần nạp thêm tiền là hiển thị ngay.
- **Mất do rank:** Do **quảng cáo quá cùi bắp hoặc trả giá quá keo kiệt** $\rightarrow$ Cách khắc phục: Bơm thêm tiền không giải quyết được gốc rễ; phải sửa nội dung quảng cáo để tăng Quality Score hoặc nâng trần Max CPC lên.

### 3.2. `Lượt chuyển đổi` vs. `Conversions (by conv. time)`
- **Lượt chuyển đổi (Mặc định):** Đơn hàng được gắn ngược về **ngày khách nhấp quảng cáo** (dùng để phân tích xem từ khóa nào thực sự hiệu quả và để máy học học việc).
- **Conversions (by conv. time):** Đơn hàng được gắn vào **ngày khách thực hiện mua hàng** (dùng để đối soát số lượng đơn với kế toán hoặc cổng Affiliate trong ngày hôm đó).

---

## 4. Bảng Tra Cứu Áp Dụng Nhanh Theo Mục Tiêu

| Tình huống / Mục tiêu | Các chỉ số bắt buộc phải xem | Hành vi áp dụng |
| :--- | :--- | :--- |
| **Không đo được chuyển đổi (Blackbox - Traveloka/Trip)** | `Clicks`, `Avg. CPC`, `CTR`, `Search Lost IS (budget)` | Giữ Avg. CPC dưới ngưỡng Max CPC; chặn từ khóa rác để kéo CTR lên cao. |
| **Đo được đơn hàng (E-com / OCI Shopee)** | `Conversions`, `Cost / Conv (CPA)`, `CVR (%)` | So sánh CPA thực tế với hoa hồng/lợi nhuận; bật Target CPA khi đủ 30 đơn. |
| **Chiến dịch không tiêu hết ngân sách** | `Impressions`, `Search IS`, `Search Lost IS (rank)` | Kiểm tra xem từ khóa có quá hẹp không; kiểm tra Lost IS (rank) để tăng giá thầu. |
| **Tiêu tiền quá nhanh, giữa ngày đã hết tiền** | `Search Lost IS (budget)`, `Cost / Ngày` | Giảm Max CPC xuống một chút để chia nhỏ ngân sách kéo được nhiều click rẻ hơn suốt cả ngày. |
