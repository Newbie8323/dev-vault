# [HH-003] Tìm Hiểu Google AI Max Cho Search

- **Chủ đề:** Google Ads
- **Ngày ghi:** 2026-11-26
- **Áp dụng:** Phân tích bản chất AI Max for Search, so sánh với RSA & DSA, cùng cẩm nang kiểm soát rủi ro khi chạy Affiliate/Shopee không brandkey.
- **Mục tiêu:** Hiểu đúng bản chất 3 trụ cột tự động hóa, làm chủ kỹ thuật mở rộng URL và thiết lập hàng rào bảo vệ (Guardrails) tránh mất hoa hồng.
- **Tags:** ai-max, google-ads, rsa, dsa, shopee, affiliate, automation

---

> **Tóm tắt nhanh**: AI Max for Search không phải là loại chiến dịch mới như PMax, mà là **bản nâng cấp AI tích hợp trực tiếp vào chiến dịch Tìm kiếm (Search)**. Nó đóng vai trò như một cỗ máy "lai ghép", nâng cấp RSA và DSA bằng mô hình ngôn ngữ lớn (LLM): tự khớp ý định tìm kiếm, tự tạo tiêu đề thích ứng và tự mở rộng landing page. Tuy nhiên, khi chạy Affiliate không brandkey, nếu không khóa chặt hàng rào bảo vệ (Guardrails), AI sẽ tự động "cắn trộm" Brand gây rủi ro hủy hoa hồng.

---

## 1. Bản Chất Cốt Lõi: AI Max Là Gì?

Trước đây, khi vận hành Google Search truyền thống, bạn phải tự gánh 3 công việc thủ công:
1. Tự gom và cắm danh sách từ khóa (Exact, Phrase, Broad).
2. Tự viết tay hàng chục tiêu đề (Headlines) và mô tả (Descriptions).
3. Gắn cố định một liên kết trang đích (Landing Page).

**AI Max (AI Max for Search campaigns)** là gói nâng cấp tự động hóa của Google can thiệp toàn diện vào 3 khâu này thông qua 3 trụ cột:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        3 TRỤ CỘT CỦA AI MAX                            │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Intent Matching       : Dùng AI bắt trọn ý định tìm kiếm dạng đàm   │
│                            thoại, câu dài dù bạn không cài từ khóa đó. │
│ 2. Automatically Created : Dùng LLM quét website để tự sinh tiêu đề/   │
│    Assets                  mô tả khớp sát với ngữ cảnh khách vừa tìm.  │
│ 3. Final URL Expansion   : Tự động chọn URL con phù hợp nhất trên web  │
│                            để đưa khách vào thay vì cố định 1 link.    │
└────────────────────────────────────────────────────────────────────────┘
```

> [!NOTE]
> **Phân biệt nhanh AI Max vs. Performance Max (PMax):**
> - **PMax**: Rải ngân sách trên **toàn bộ hệ sinh thái Google** (YouTube, Gmail, Display, Maps, Search). Phù hợp kéo chuyển đổi tổng lực đa kênh.
> - **AI Max**: Chỉ tối ưu chuyên sâu **riêng mạng Tìm kiếm (Google Search)**, giữ trọn thế mạnh đón đầu nhu cầu chủ động của khách hàng.

---

## 2. Mối Quan Hệ Với Các Định Dạng Search Quen Thuộc (RSA & DSA)

Hiểu đúng vị trí của AI Max so với 2 định dạng tìm kiếm bạn đang chạy:

### 2.1. Đối với RSA (Responsive Search Ads) - Bật AI Max được không?
👉 **Hoàn toàn được, và RSA chính là đối tượng phục vụ số 1 của AI Max!**
- **Không làm mất nội dung cũ:** 15 dòng tiêu đề và 4 mô tả bạn tự viết tay vẫn được giữ nguyên và ưu tiên phân phối.
- **Cơ chế lai ghép thông minh (Hybrid):** Khi khách gõ những truy vấn dài hoặc lạ mà 15 tiêu đề viết tay chưa bao quát hết, AI sẽ tự động trích xuất nội dung từ trang web để tạo thêm tiêu đề mới lấp vào khoảng trống.
- **Hiệu quả:** Tăng điểm liên quan của quảng cáo (Ad Relevance) $\rightarrow$ Tăng CTR và kéo giảm giá thầu CPC.

### 2.2. Đối với DSA (Dynamic Search Ads) - AI Max khác gì DSA cũ?
Thực chất, **AI Max chính là bước tiến hóa thế hệ mới của DSA**.

| Tiêu chí | DSA truyền thống | AI Max for Search |
| :--- | :--- | :--- |
| **Công nghệ cốt lõi** | Google Bot đọc chỉ mục web (crawl index) và so khớp từ khóa cơ bản. | Mô hình ngôn ngữ lớn (LLM) hiểu sâu ngữ nghĩa (Semantic Search). |
| **Cơ chế sinh tiêu đề** | Bốc nguyên xi thẻ `<title>` hoặc `<h1>` của web. Tiêu đề thường thô cứng, dễ cụt lủn nếu web chưa chuẩn SEO. | Tự xào nấu câu chữ, sáng tạo thêm lời kêu gọi hành động (CTA) tự nhiên như người viết. |
| **Tín hiệu thời gian thực** | Chỉ dựa vào nội dung web và từ khóa người dùng gõ. | Kết hợp đa tín hiệu: Ngữ cảnh tìm kiếm, vị trí, lịch sử quan tâm, thời điểm. |
| **Khả năng kiểm soát** | Chỉ loại trừ URL cơ bản bằng quy tắc chứa từ. | Bổ sung thêm công cụ **AI Brief** (ra lệnh cho AI bằng văn bản tự nhiên) + Brand Exclusions. |

---

## 3. Bản Chất Kỹ Thuật Của Cơ Chế Mở Rộng URL (Final URL Expansion)

Mở rộng URL thực chất là **chức năng cơ bản vốn có của DSA**, nhưng được AI Max nâng cấp khả năng phân tích ngữ nghĩa để chọn trang đích thông minh hơn.

Khi áp dụng mở rộng URL, có 2 nguyên tắc kỹ thuật bất biến cần ghi nhớ:

1. **Quy tắc khóa phạm vi danh mục (`URL contains /danh-muc/`):**
   - Khi bạn cài đặt: `URL contains "/san-pham/"`, Google **BẮT BUỘC chỉ được phép mở rộng trong các URL có chứa chuỗi đó** (ví dụ: `domain.com/san-pham/noi-chien`, `domain.com/san-pham/ban-ui`).
   - Google **TUYỆT ĐỐI KHÔNG THỂ** tự ý nhảy sang trang chủ (`domain.com/`), trang tin tức (`/tin-tuc/`) hay các trang nằm ngoài danh mục đã chỉ định.
2. **Kịch bản chạy "All Page" (Toàn bộ website):**
   - **Chỉ nên chạy All Page khi:** Toàn bộ các URL con trên website của bạn **đều đã gắn mã tracking affiliate** (dù khách rớt vào bài nào thì khi họ mua hàng bạn vẫn nhận được hoa hồng).
   - **Không chạy All Page khi:** Website có lẫn lộn giữa bài bán hàng (có tracking) và bài tin tức/chính sách (không có tracking) $\rightarrow$ Khách rớt vào bài không tracking sẽ gây thất thoát hoa hồng và lãng phí ngân sách click.

---

## 4. Tình Huống Thực Chiến: Chạy Sản Phẩm Shopee (Affiliate) Không Dùng Brandkey

Trong mô hình Affiliate Shopee hoặc các sản phẩm có nhãn hàng độc quyền, chính sách thường **nghiêm cấm chạy từ khóa thương hiệu (Brandkey)**. Khi thử nghiệm AI Max cho mô hình này, có 2 rủi ro sống còn:

### 4.1. Rủi ro tự "cắn trộm" Brand từ Intent Matching
- **Cơ chế:** AI không nhìn mặt chữ mà phân tích ý định (Intent).
- **Thực tế:** Bạn chỉ cắm từ khóa chung `nồi chiên không dầu`, nhưng khách gõ: *"nồi chiên lock lock shopee sale"*. Vì AI thấy người này có nhu cầu mua rất cao $\rightarrow$ **Nó lập tức kích hoạt quảng cáo!**
- **Hậu quả:** Search Terms bị dính đầy từ khóa Brand của sàn và hãng $\rightarrow$ Vừa cắn click giá cao, vừa vi phạm quy định của sàn.

### 4.2. Rủi ro mạo danh thương hiệu từ Automatically Created Assets
- **Kinh nghiệm từ DSA cũ:** Ở DSA truyền thống, khi bạn chỉ nhập mô tả và để Google tự sinh tiêu đề từ trang web, bot kiểm duyệt của Google thường duyệt rất nới tay vì xem đó là phản ánh trung thực trang đích (tự gõ brand vào mô tả thì chết, nhưng tiêu đề DSA tự sinh thì chạy bình thường).
- **Khác biệt nguy hiểm của AI Max:** AI Max dùng LLM để tự xào nấu câu chữ. Nếu trên trang pre-landing có nút *"Mua tại Shopee"*, AI có thể tự chế ra tiêu đề: *"Mua Ngay Tại Shopee Giảm 50%"* hoặc *"Chính Hãng Shopee Mall"*.
- **Rủi ro lớn nhất:** Không phải từ Google, mà từ **đội ngũ kiểm toán của Shopee Affiliate**. Họ quét thủ công bằng mắt thường, thấy mẫu quảng cáo có chữ Shopee trên tiêu đề hoặc kéo traffic từ brand sàn $\rightarrow$ **Hủy toàn bộ hoa hồng của kỳ đối soát.**

---

## 5. Checklist Hàng Rào Bảo Vệ (Guardrails) 4 Bước Khi Áp Dụng

Để tận dụng sức mạnh tự động hóa của AI Max / DSA mà vẫn bảo vệ an toàn cho tài khoản và doanh thu Affiliate, **BẮT BUỘC** triển khai 4 chốt chặn sau:

- [ ] **Bước 1: Khóa URL theo danh mục chuẩn tracking**  
  Không mở toang All Webpages. Dùng điều kiện: `URL contains "/danh-muc-co-link-affiliate/"` để Google chỉ mở rộng trong các trang sinh ra hoa hồng.
- [ ] **Bước 2: Chặn cứng danh sách Brand Exclusion**  
  Thêm *Shopee*, *Shopee Mall*, tên sàn và tên các nhãn hàng độc quyền vào danh sách Brand Exclusion ở cấp chiến dịch để triệt tiêu Intent Matching tự khớp Brand.
- [ ] **Bước 3: Phủ định URL rác & từ khóa rác**  
  - Loại trừ URL chứa: `shopee`, `/chinh-sach/`, `/gioi-thieu/`, `/contact/`.  
  - Thêm Negative Keywords phủ định cụm từ & chính xác: *shopee, shoppe, lazada, tiki, lừa đảo, tuyển dụng*.
- [ ] **Bước 4: Kiểm soát nội dung sinh tự động**  
  - **An toàn nhất:** Tắt tính năng Automatically Created Assets (tự viết tiêu đề và mô tả bằng tay).  
  - **Nếu vẫn bật:** Bắt buộc nhập AI Brief ra lệnh cấm: *"Tuyệt đối không lấy tên thương hiệu sàn TMĐT đưa vào tiêu đề và mô tả quảng cáo"*.
