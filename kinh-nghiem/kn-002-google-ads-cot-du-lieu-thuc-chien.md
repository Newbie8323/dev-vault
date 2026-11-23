# [KN-002] Cẩm Nang & Bảng Cột Dữ Liệu Thực Chiến Trên Google Ads

> **Mã tài liệu:** KN-002  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Metrics & Custom Columns  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `metrics`, `custom-columns`, `toi-uu-chien-dich`, `kinh-nghiem`

---

## 1. Bản chất & Sai lầm thường gặp khi xem báo cáo Google Ads

Khi mới chạy Google Ads (hoặc dùng giao diện mặc định), bảng số liệu thường tràn ngập các chỉ số phù phiếm (Vanity Metrics) như Số lần hiển thị (Impressions), Lượt click (Clicks) đơn thuần. Nếu nhìn vào đó:
- Dễ lầm tưởng chiến dịch chạy hiệu quả vì "nhiều click, giá click rẻ", trong khi không có ai mua hàng/liên hệ.
- Bị phân tâm bởi hàng chục cột mặc định không phục vụ trực tiếp cho việc ra quyết định (tăng/giảm ngân sách, đổi giá thầu, phủ từ khóa).

**Nguyên tắc chọn cột cốt lõi:** Một cột số liệu chỉ có giá trị khi nó trả lời được ít nhất 1 trong 3 câu hỏi:
1. Tiền đang tiêu vào đâu và có đang bị lãng phí không?
2. Khách hàng bấm vào có chuyển đổi ra hành vi thực tế (gọi điện, điền form, mua hàng) không?
3. Vị trí quảng cáo & tỷ lệ tiếp cận đối thủ đang ở mức nào?

---

## 2. Chi tiết các nhóm cột quan trọng & ý nghĩa thực tế

### Nhóm 1: Hiệu suất cơ bản (Traffic & Cost)
- **Clicks (Lượt nhấp):** Số lần người dùng bấm vào quảng cáo.
- **Impressions (Số lượt hiển thị):** Số lần quảng cáo xuất hiện trên trang kết quả tìm kiếm/mạng hiển thị.
- **CTR (Tỷ lệ nhấp chuột = Clicks / Impressions):**
  - Đánh giá độ hấp dẫn của mẫu quảng cáo và mức độ liên quan giữa từ khóa với tiêu đề.
  - *Mốc chuẩn Search:* Thường từ 5% – 12%+ là tốt. Dưới 3% là dấu hiệu tiêu đề viết kém hoặc từ khóa quá rộng.
- **Avg. CPC (Chi phí trung bình mỗi lượt nhấp):** Số tiền thực tế phải trả cho mỗi click.
- **Cost (Chi phí):** Tổng ngân sách đã tiêu trong khoảng thời gian xem báo cáo.

### Nhóm 2: Chuyển đổi & Hiệu quả kinh doanh (Conversions - Quan trọng nhất)
- **Conversions (Lượt chuyển đổi):** Số hành động mong muốn đã hoàn thành (mua hàng, gửi form, gọi điện, nhắn Zalo). *Bắt buộc phải setup tracking đúng thì cột này mới có ý nghĩa.*
- **Cost / conv. (Chi phí trên mỗi lượt chuyển đổi - CPA):**
  - Công thức: `Tổng chi phí / Lượt chuyển đổi`.
  - Giúp trả lời ngay: Mất bao nhiêu tiền để có 1 lead hoặc 1 đơn hàng?
- **Conv. rate (Tỷ lệ chuyển đổi = Conversions / Clicks):**
  - Tỷ lệ người vào web chịu để lại thông tin hoặc mua hàng.
  - Nếu CTR cao (quảng cáo tốt) nhưng Conv. rate thấp (< 1 - 2%): Vấn đề nằm ở trang đích (Landing Page), tốc độ tải trang hoặc giá sản phẩm chưa cạnh tranh.
- **Conv. value (Giá trị chuyển đổi):** Tổng doanh thu hoặc giá trị quy đổi thu được từ các chuyển đổi (thường dùng cho E-commerce).
- **Conv. value / Cost (ROAS = Doanh thu / Chi phí):**
  - Báo hiệu 1 đồng quảng cáo mang về bao nhiêu đồng doanh thu (Ví dụ: 4.5 = bỏ 1 triệu thu về 4.5 triệu).

### Nhóm 3: Chất lượng & Độ cạnh tranh (Competitive & Quality Metrics)
- **Quality Score (Điểm chất lượng - Thang điểm 1 đến 10):**
  - Chỉ số nội bộ Google chấm cho Từ khóa. Điểm càng cao (> 7/10), giá thầu CPC càng rẻ và vị trí hiển thị càng tốt.
  - Đi kèm 3 cột thành phần để biết cách sửa:
    1. *Expected CTR (CTR dự kiến)*
    2. *Ad relevance (Độ liên quan của quảng cáo)*
    3. *Landing page exp. (Trải nghiệm trang đích)*
- **Search Impr. share (Tỷ lệ hiển thị trên mạng tìm kiếm):**
  - Quảng cáo của bạn hiển thị được bao nhiêu % so với tổng số lượt tìm kiếm tiềm năng trên thị trường.
- **Search lost IS (budget) - Tỷ lệ hiển thị bị mất do ngân sách:**
  - Báo hiệu: Quảng cáo đang chạy tốt nhưng hết tiền giữa ngày nên bị tắt. Cần tăng ngân sách nếu CPA đang có lãi.
- **Search lost IS (rank) - Tỷ lệ hiển thị bị mất do thứ hạng (Ad Rank):**
  - Báo hiệu: Giá thầu quá thấp hoặc Điểm chất lượng quá tệ khiến quảng cáo rớt xuống dưới đối thủ.

### Nhóm 4: Vị trí hiển thị (Search Impression Share Top & Abs. Top)
- **Impr. (Abs. Top) % (Tỷ lệ hiển thị ở vị trí đầu tiên tuyệt đối):** Phần trăm quảng cáo nằm ở vị trí số 1 trên cùng trang 1.
- **Impr. (Top) % (Tỷ lệ hiển thị ở nhóm trên cùng):** Phần trăm quảng cáo xuất hiện trong nhóm 3 - 4 kết quả phía trên kết quả tự nhiên.

---

## 3. Bảng thiết lập cột khuyến nghị (Khung chuẩn thực chiến)

Khi vào Google Ads, chọn **Cột (Columns) -> Sửa đổi cột (Modify columns)** và sắp xếp theo đúng thứ tự ưu tiên dưới đây:

| STT | Tên cột (Giao diện EN) | Tên cột (Giao diện VI) | Nhóm chỉ số | Mục đích sử dụng thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Campaign / Ad group** | Chiến dịch / Nhóm QC | Cơ bản | Định danh đối tượng đang phân tích |
| **2** | **Status** | Trạng thái | Quản trị | Biết chiến dịch đang chạy, bị giới hạn ngân sách, hay lỗi duyệt mẫu tin |
| **3** | **Budget** | Ngân sách | Chi phí | Ngân sách ngày hiện tại đang cấp |
| **4** | **Cost** | Chi phí | Chi phí | Tổng tiền đã cắn trong kỳ xem báo cáo |
| **5** | **Conversions** | Lượt chuyển đổi | Hiệu quả | Kết quả cuối cùng (Cuộc gọi, Lead, Mua hàng) |
| **6** | **Cost / conv.** | Chi phí / chuyển đổi | Hiệu quả | Giá vốn để có 1 chuyển đổi (Đo lường lãi/lỗ) |
| **7** | **Conv. rate** | Tỷ lệ chuyển đổi | Hiệu quả | Đánh giá sức khỏe trang đích (Landing page) |
| **8** | **Clicks** | Số lượt nhấp | Lưu lượng | Lượng truy cập thu về |
| **9** | **Impressions** | Lượt hiển thị | Lưu lượng | Độ phủ thị trường |
| **10** | **CTR** | Tỷ lệ nhấp | Hấp dẫn | Đánh giá mẫu tin quảng cáo và từ khóa |
| **11** | **Avg. CPC** | CPC trung bình | Giá thầu | Chi phí trung bình để mua 1 lượt click |
| **12** | **Search Impr. share** | Tỷ lệ hiển thị TK | Cạnh tranh | Thị phần hiển thị bạn đang chiếm lĩnh |
| **13** | **Search lost IS (budget)**| Tỷ lệ mất do ngân sách| Tối ưu | Cơ hội mở rộng: Tăng tiền để hốt thêm khách nếu CPA đang rẻ |
| **14** | **Search lost IS (rank)**  | Tỷ lệ mất do thứ hạng | Tối ưu | Cần cải thiện mẫu tin, điểm chất lượng hoặc tăng Max CPC |
| **15** | **Quality Score** *(Xem ở tab Keywords)* | Điểm chất lượng | Chất lượng | Theo dõi điểm sức khỏe từ khóa (thang 1-10) |

---

## 4. Hướng dẫn đọc số liệu & ra quyết định (Actionable Insights)

### Trường hợp 1: CTR cao (> 8%) nhưng Conv. rate rất thấp (< 0.5%)
- **Chẩn đoán:** Quảng cáo viết giật gân, hấp dẫn nhưng khi bấm vào web thì nội dung không khớp, web tải chậm, form lỗi, hoặc giá quá đắt.
- **Hành động:** Tối ưu lại Landing Page, kiểm tra lại luồng đặt hàng trên điện thoại di động (Mobile UX).

### Trường hợp 2: Search lost IS (budget) > 40% và Cost / conv. đang rất tốt
- **Chẩn đoán:** Bạn đang có một chiến dịch sinh lời tốt, nhưng hết ngân sách sớm trong ngày, nhường khách hàng cho đối thủ vào buổi chiều/tối.
- **Hành động:** Nâng ngay ngân sách hàng ngày thêm 20% - 30% để vét thêm lượng khách hàng tiềm năng.

### Trường hợp 3: Search lost IS (rank) > 50% và Avg. CPC đã khá cao
- **Chẩn đoán:** Điểm chất lượng (Quality Score) của bạn đang bị thấp (thường do Ad Relevance hoặc Landing Page Experience chấm mức "Below Average").
- **Hành động:** Tách nhóm quảng cáo nhỏ hơn (SKAG hoặc nhóm chủ đề hẹp), viết tiêu đề chứa sát từ khóa người dùng tìm, đưa khách đến đúng danh mục cụ thể thay vì trang chủ chung chung.

### Trường hợp 4: Clicks nhiều, chi phí hết nhanh nhưng không có chuyển đổi
- **Chẩn đoán:** Bị cắn tiền bởi các từ khóa đối sánh rộng (Broad Match) chứa từ tìm kiếm rác hoặc sai đối tượng.
- **Hành động:** Mở ngay báo cáo **Cụm từ tìm kiếm (Search Terms)**, rà soát và thêm ngay các từ khóa rác vào danh sách **Từ khóa phủ định (Negative Keywords)**.

---

## 5. Quy trình lưu mẫu cột trên Google Ads (Để dùng lại mãi mãi)
1. Trong màn hình Chiến dịch, bấm biểu tượng **Cột (Columns)** -> **Sửa đổi cột (Modify columns)**.
2. Tích chọn các cột theo đúng bảng ở **Mục 3**.
3. Kéo thả cột ở bảng bên phải để sắp xếp thứ tự theo luồng: **Tên -> Chi phí -> Chuyển đổi -> Lưu lượng -> Vị trí & Cạnh tranh**.
4. Ở góc dưới bên trái của popup, tích vào ô: **Lưu bộ cột của bạn (Save your column set)**.
5. Đặt tên: `Thực chiến - Tối ưu Chuyển đổi (Conversion Focus)` rồi bấm **Áp dụng (Apply)**.
