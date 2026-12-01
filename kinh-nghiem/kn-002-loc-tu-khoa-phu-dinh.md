# [KN-002] Giải Thích Các Dạng Khớp & Lọc Từ Khóa Phủ Định

- **Chủ đề:** Google Ads
- **Ngày ghi:** 2026-11-30
- **Áp dụng:** Chiến dịch Google Ads Tìm kiếm (Search), Dynamic Search Ads (DSA), Smart Bidding.
- **Mục tiêu:** Hiểu đúng cơ chế từng dạng khớp (Match Type) để chặn đúng truy vấn rác, tránh phủ định oan truy vấn ra đơn và kết hợp N-gram lọc Search Terms hiệu quả.
- **Tags:** google-ads, negative-keywords, search-terms, n-gram

---

## 1. Bản Chất Các Loại Khớp Từ Khóa (Match Types)

Trong Google Ads, có 3 loại khớp cốt lõi dùng cho cả lúc lên chiến dịch (nhắm mục tiêu) lẫn khi lọc từ khóa phủ định:

### A. Khớp rộng (`từ khóa`) — *Broad Match*
- **Cơ chế:** Khớp với các tìm kiếm có chứa tất cả các từ (không cần đúng thứ tự, có thể xen từ ở giữa) hoặc các biến thể liên quan, từ đồng nghĩa, ý định tương tự.
- **Ví dụ:** Từ khóa `vé máy bay giá rẻ`
  - **Khớp:** `mua vé máy bay giá rẻ`, `giá rẻ vé máy bay hôm nay`, `vé giá rẻ đi máy bay`
  - **Không khớp (khi phủ định):** `vé máy bay khuyến mãi` (thiếu từ "giá", "rẻ")
- **Khi nào dùng:** Dùng khi lên camp mới cần mở rộng tệp khách hàng (kết hợp Smart Bidding). Khi làm phủ định thì hạn chế dùng cho cụm từ dài vì dễ chặn nhầm khi người dùng đảo trật tự từ.

### B. Khớp cụm từ (`"từ khóa"`) — *Phrase Match*
- **Cơ chế:** Khớp với các tìm kiếm chứa cụm từ đó theo **đúng thứ tự** (hoặc giữ nguyên ý nghĩa cốt lõi của cụm từ). Có thể thêm từ ở phía trước hoặc phía sau, nhưng hạn chế chèn từ làm đổi nghĩa vào giữa.
- **Ví dụ:** Từ khóa `"miễn phí"` hoặc `"vé máy bay giá rẻ"`
  - Với `"miễn phí"`: Khớp `tải app miễn phí`, `miễn phí vận chuyển`, `vé máy bay miễn phí 0 đồng`.
  - Với `"vé máy bay giá rẻ"`: Khớp `đặt vé máy bay giá rẻ vietjet`; không khớp `giá rẻ vé máy bay` (bị đảo thứ tự).
- **Khi nào dùng:** Cân bằng tốt nhất giữa độ phủ và độ chính xác. Dùng phổ biến khi lên camp lẫn khi phủ định các gốc từ rác như `"miễn phí"`, `"lừa đảo"`, `"tuyển dụng"`, `"hướng dẫn"`, `"thanh lý"`, `"cũ"`.

### C. Khớp chính xác (`[từ khóa]`) — *Exact Match*
- **Cơ chế:** Chỉ khớp khi người dùng gõ **chính xác cụm từ** trong ngoặc vuông, đúng thứ tự, **không thừa và không thiếu từ nào** (hoặc các biến thể có cùng ý định tìm kiếm y hệt khi nhắm mục tiêu).
- **Ví dụ:** Từ khóa `[vé máy bay]`
  - **Khớp:** `vé máy bay`
  - **Không khớp:** `vé máy bay giá rẻ`, `đặt vé máy bay`, `vé máy bay hà nội`
- **Khi nào dùng:** Dùng khi muốn kiểm soát chặt ngân sách cho từ khóa chủ lực lúc lên camp, hoặc dùng khi phủ định một truy vấn quá chung chung mà vẫn muốn giữ lại các biến thể dài hơn (long-tail) chứa nó.

---

## 2. Bảng So Sánh Nhanh & Lưu Ý Thực Tế

| Loại khớp | Ký hiệu | Thứ tự từ | Thêm từ trước/sau? | Mức độ kiểm soát |
| :--- | :---: | :---: | :---: | :--- |
| **Khớp rộng** | `từ khóa` | Tự do | Có | Thấp (phủ rộng nhất) |
| **Khớp cụm từ** | `"từ khóa"` | Cố định | Có | **Cân bằng (Khuyên dùng)** |
| **Khớp chính xác** | `[từ khóa]` | Cố định | Không | Cao nhất (chặn/nhắm hẹp) |

> ⚠️ **Lưu ý sự khác biệt giữa Nhắm mục tiêu và Phủ định:**
> - **Khi nhắm mục tiêu (Target):** Google tự động mở rộng sang biến thể gần đúng (sai chính tả, số ít/số nhiều, từ đồng nghĩa).
> - **Khi phủ định (Negative):** Google **không** tự động chặn biến thể gần đúng. Ví dụ phủ định `"miễn phí"` sẽ không chặn `mien phi` (không dấu) — cần thêm cả hai nếu thấy đốt tiền.
> - **Giới hạn 10 từ:** Từ khóa phủ định chỉ có hiệu lực với cụm từ tối đa 10 từ.

---

## 3. Phân Tầng Cấp Độ Đặt Phủ Định

Đặt đúng cấp độ giúp tránh tình trạng nhóm này chặn nhầm truy vấn ra tiền của nhóm khác:

1. **Danh sách phủ định chung (Account-level Lists):**
   - Áp dụng cho toàn bộ tài khoản.
   - Chỉ chứa các từ rác 100% không bao giờ ra đơn bất kể ngành nào: `"lừa đảo"`, `"tuyển dụng"`, `"việc làm"`, `"login"`, `"phốt"`, `"bắt giữ"`.
2. **Cấp Chiến dịch (Campaign-level):**
   - Chặn các từ không phù hợp với sản phẩm/dịch vụ của chiến dịch đó.
   - *Ví dụ:* Chiến dịch vé máy bay thì phủ định `"khách sạn"`, `"tour"`, `"homestay"`.
3. **Cấp Nhóm quảng cáo (Ad Group-level):**
   - Dùng để điều hướng truy vấn, tránh ăn thịt từ khóa (cannibalization) giữa các nhóm.
   - *Ví dụ:* Nhóm "Vé máy bay Hà Nội Đà Nẵng" cần phủ định `[vé máy bay hà nội sài gòn]` để ép Google hiển thị đúng nhóm quảng cáo chuyên biệt.
4. **Loại trừ URL đối với Dynamic Search Ads (DSA):**
   - Với DSA, bắt buộc thêm loại trừ URL (Negative URL Targets) cho các trang không bán hàng: `/blog/*`, `/tin-tuc/*`, `/tuyen-dung/*`, `/chinh-sach-bao-mat/*`.

---

## 4. Kết Hợp N-Gram Để Lọc Search Terms Nhanh

Thay vì đọc từng dòng Search Terms đơn lẻ, hãy tách cụm từ tìm kiếm thành các đơn vị 1-từ (1-gram), 2-từ (2-gram), 3-từ (3-gram) để gom tổng chi phí của từng gốc từ rác.

- **Tool nội bộ:** Dùng `Main_Projects/Google Ads/loc-cum-tu-tim-kiem` (kéo thả file CSV Search Terms để tự tách N-gram, xem tổng click/chi phí và copy nhanh định dạng `"..."`).
- **Ngưỡng hành động:**
  - Cụm N-gram tốn từ `1.5 × Target CPA` mà chuyển đổi = 0 → Phủ định ngay ở dạng **Khớp cụm từ (`"..."`)**.
  - Chiến dịch mới (< 14 ngày): Rà soát 2 ngày/lần. Chiến dịch ổn định: 1 lần/tuần.
  - Sau khi thêm phủ định, kiểm tra tab *Khuyến nghị (Recommendations)* xem có cảnh báo *"Từ khóa phủ định đang chặn quảng cáo của bạn"* hay không.
