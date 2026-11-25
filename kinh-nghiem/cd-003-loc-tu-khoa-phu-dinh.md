# Lọc Từ Khóa Phủ Định & N-Gram Search Terms

> **Mã:** `CD-003`  
> **Chủ đề:** Google Ads & Tracking  
> **Áp dụng:** Chiến dịch Google Ads Tìm kiếm (Search), Dynamic Search Ads (DSA), Smart Bidding.  
> **Mục tiêu:** Cắt giảm lãng phí ngân sách từ cụm từ tìm kiếm rác, mở rộng phủ định theo cụm N-gram và kiểm soát chất lượng click.  
> **Ngày ghi:** 2026-11-23  
> **Tags:** google-ads, search-terms, negative-keywords, n-gram

---

## 1. Nguyên Tắc Cốt Lõi

Google Ads mở rộng phạm vi khớp từ khóa ngày càng rộng (kể cả Khớp cụm từ Phrase match). Nếu chỉ xem cụm từ tìm kiếm đơn lẻ từng dòng, bạn sẽ bỏ sót các mẫu từ khóa rác lặp lại dưới nhiều biến thể khác nhau.

Nguyên tắc xử lý:
1. **Phân tích theo N-gram:** Tách các cụm từ tìm kiếm dài thành các đơn vị 1-từ (1-gram), 2-từ (2-gram), 3-từ (3-gram) để tính tổng chi phí và số click tích lũy của từng từ riêng lẻ.
2. **Ưu tiên phủ định gốc từ:** Nếu từ con (ví dụ: *miễn phí*, *cũ*, *hướng dẫn*) luôn đốt tiền mà không sinh đơn, phủ định ngay từ đó ở dạng cụm từ thay vì đi chặn từng câu tìm kiếm đơn lẻ.
3. **Phân loại cấp độ phủ định:** Đặt đúng cấp độ (Danh sách phủ định chung, Cấp Chiến dịch hay Cấp Nhóm quảng cáo) để tránh chặn nhầm truy vấn ra tiền của nhóm khác.

---

## 2. Bóc Tách N-Gram Là Gì & Cách Tính

Một truy vấn tìm kiếm gồm nhiều từ ghép lại. Khi nhiều truy vấn khác nhau cùng chứa một từ khóa vô nghĩa, chi phí tích lũy của từ đó sẽ rất lớn dù mỗi truy vấn chỉ tốn vài click.

| Cụm từ tìm kiếm thực tế | Clicks | Chi phí | N-gram 1 từ xuất hiện |
| :--- | :---: | :---: | :--- |
| `vé máy bay giá rẻ miễn phí` | 10 | 15.000đ | `miễn` (10 clicks), `phí` (10 clicks), `miễn phí` (2-gram) |
| `tải nhạc chuông miễn phí` | 15 | 20.000đ | `miễn` (15 clicks), `phí` (15 clicks), `miễn phí` (2-gram) |
| `cách đặt phòng miễn phí` | 8 | 12.000đ | `miễn` (8 clicks), `phí` (8 clicks), `miễn phí` (2-gram) |

*Tổng hợp theo N-gram 2 từ `miễn phí`:* Tích lũy **33 clicks** và tốn **47.000đ** nhưng chuyển đổi = 0.
$\rightarrow$ Quyết định: Thêm `"miễn phí"` vào danh sách phủ định khớp cụm từ cấp chiến dịch.

### Công Cụ Bóc Tách Thực Tế
Không bóc tách N-gram thủ công bằng Excel vì tốn thời gian và dễ sót:
* **Tool nội bộ:** Dùng công cụ `Main_Projects/Google Ads/loc-cum-tu-tim-kiem` (chạy Web Worker xử lý ngầm trên trình duyệt, không gửi dữ liệu ra ngoài, tự tách 1-word, 2-word, 3-word và hỗ trợ dịch tự động).
* **Xuất file:** Tải file `Search terms` từ Google Ads dạng CSV $\rightarrow$ Kéo thả vào công cụ để lọc ra danh sách N-gram tốn tiền nhất kèm 1-click copy định dạng `"..."`.

---

## 3. Quy Tắc Chọn Dạng Khớp & Phân Tầng Cấp Độ Phủ Định

### A. Chọn dạng khớp phù hợp
| Dạng khớp phủ định | Ký hiệu | Cơ chế chặn | Khi nào nên dùng |
| :--- | :---: | :--- | :--- |
| **Khớp cụm từ** | `"từ khóa"` | Chặn mọi tìm kiếm chứa cụm từ đó theo đúng thứ tự (có thể thêm từ đằng trước/sau). | **Dùng 80-90% trường hợp.** Dùng cho các từ rác phổ quát: `"miễn phí"`, `"lừa đảo"`, `"tuyển dụng"`, `"hướng dẫn"`, `"cũ"`, `"thanh lý"`. |
| **Khớp chính xác** | `[từ khóa]` | Chỉ chặn khi người dùng gõ chính xác cụm từ đó, không thừa không thiếu từ nào. | Dùng khi cụm từ đó không ra đơn ở nhóm này, nhưng các biến thể dài hơn của nó vẫn có thể ra đơn. Tránh phủ định oan. |
| **Khớp rộng phủ định** | `từ khóa` | Chặn nếu câu tìm kiếm chứa đủ các từ đó ở bất kỳ thứ tự nào. | Hạn chế dùng vì dễ gây chặn nhầm truy vấn tiềm năng khi câu dài đổi trật tự từ. |

### B. Phân tầng cấp độ đặt phủ định
Tránh ném mọi từ khóa vào một chỗ gây chặn chéo giữa các chiến dịch:
1. **Cấp Danh sách phủ định chung (Account-level Lists):**
   - Áp dụng cho toàn bộ tài khoản.
   - Chỉ chứa các từ rác 100% không bao giờ sinh ra đơn hàng bất kể ngành nào: `"lừa đảo"`, `"tuyển dụng"`, `"việc làm"`, `"login"`, `"phốt"`, `"bắt giữ"`.
2. **Cấp Chiến dịch (Campaign-level):**
   - Chặn các từ không phù hợp với toàn bộ chiến dịch đó.
   - *Ví dụ:* Chiến dịch vé máy bay thì phủ định `"khách sạn"`, `"tour"`, `"homestay"`.
3. **Cấp Nhóm quảng cáo (Ad Group-level):**
   - Dùng để điều hướng truy vấn và tránh tình trạng ăn thịt từ khóa (cannibalization) giữa các nhóm.
   - *Ví dụ:* Nhóm "Vé máy bay Hà Nội Đà Nẵng" cần phủ định `[vé máy bay hà nội sài gòn]` để ép Google hiển thị đúng nhóm quảng cáo chuyên biệt.
4. **Loại trừ URL đối với Dynamic Search Ads (DSA):**
   - Với chiến dịch DSA, Google tự quét trang web để bắt từ khóa. Bắt buộc phải thêm quy tắc loại trừ URL (Negative URL Targets) cho các trang: `/blog/*`, `/tin-tuc/*`, `/tuyen-dung/*`, `/chinh-sach-bao-mat/*`.

---

## 4. Danh Sách Phủ Định Mẫu Chuẩn Cho E-commerce & Affiliate

### Nhóm 1: Ý định không mua hàng (Informational / Free)
* `"miễn phí"`, `"free"`, `"0 đồng"`, `"không mất tiền"`
* `"hướng dẫn"`, `"cách làm"`, `"tự làm"`, `"diy"`, `"nguyên lý"`
* `"review"`, `"đánh giá"`, `"so sánh"`, `"có nên mua"`
* `"hình ảnh"`, `"video"`, `"ảnh chụp"`, `"wallpaper"`

### Nhóm 2: Ý định tìm đồ cũ / Hàng không chính hãng
* `"cũ"`, `"secondhand"`, `"2hand"`, `"thanh lý"`
* `"hàng bãi"`, `"hàng nhật bãi"`, `"chợ tốt"`, `"pass lại"`
* `"fake"`, `"nhái"`, `"replica"`, `"super fake"`, `"loại 2"`

### Nhóm 3: Dịch vụ sau bán hàng & Chăm sóc khách hàng
* `"tổng đài"`, `"hotline"`, `"số điện thoại"`, `"sdt"`, `"liên hệ"`
* `"bảo hành"`, `"sửa chữa"`, `"đổi trả"`, `"khiếu nại"`, `"lừa đảo"`
* `"trung tâm bảo hành"`, `"địa chỉ bảo hành"`, `"hướng dẫn sử dụng"`

### Nhóm 4: Tuyển dụng & Quản trị nội bộ
* `"tuyển dụng"`, `"việc làm"`, `"lương"`, `"nhân viên"`
* `"đăng nhập"`, `"login"`, `"portal"`, `"admin"`, `"nội bộ"`

---

## 5. Quy Trình Vận Hành Lọc Search Terms Định Kỳ

```text
[Báo cáo Search Terms (CSV/XLSX)]
                │
                ▼
  [Phân tích tần suất N-gram (1-word, 2-word)]
                │
       ┌────────┴────────┐
       ▼                 ▼
[Từ khóa chi phí cao,     [Từ khóa đúng đối tượng,
 chuyển đổi = 0]          chuyển đổi tốt hoặc CTR cao]
       │                         │
       ▼                         ▼
[Thêm vào Phủ định]       [Mở rộng thành từ khóa chính thức]
- Cụm từ: "từ rác"        - Dạng [chính xác] hoặc "cụm từ"
- Đúng cấp: Campaign/AdGroup - Viết mẫu ad tương thích
```

### Checklist thực hiện:
1. **Tần suất lọc:**
   - Chiến dịch mới chạy (dưới 14 ngày): Rà soát 2 ngày/lần.
   - Chiến dịch đã ổn định: Rà soát 1 lần/tuần.
2. **Ngưỡng hành động:**
   - Cụm N-gram tốn từ $1.5 \times \text{Target CPA}$ (hoặc vượt ngưỡng lợi nhuận kỳ vọng của 1 đơn) mà không ra đơn $\rightarrow$ Phủ định ngay.
   - Cụm từ có tỷ lệ nhấp (CTR) bất thường nhưng thời gian trên trang cực thấp (bounce ngay) $\rightarrow$ Kiểm tra lại độ phù hợp của trang đích hoặc phủ định.
3. **Kiểm tra chéo (Cross-check):**
   - Sau khi thêm phủ định, kiểm tra thẻ *Khuyến nghị (Recommendations)* và tab *Từ khóa phủ định* xem có cảnh báo *"Từ khóa phủ định đang chặn quảng cáo của bạn"* hay không.
