# QUY CHUẨN SOẠN THẢO & ĐÓNG GÓI BÀI VIẾT DEVVAULT (WRITING-GUIDE.md)

Tài liệu này là **kim chỉ nam bắt buộc** mà AI và người dùng phải đối soát trước khi tạo mới hoặc cập nhật bất kỳ tài liệu chuyên đề nào trong DevVault.

---

## 1. Tiêu Chuẩn Hành Văn (Anti-AI Slop & Humanizer)

- **Văn phong kỹ sư thực chiến:** Viết như một ghi chép cho chính mình làm việc; đi thẳng vào vấn đề, dữ liệu, bảng số liệu và các bước thao tác thực tế.
- **Bỏ văn phong quảng cáo / AI cliché:**
  - ❌ CẤM các mẫu câu "Not X but Y" (*"Không chỉ là X mà còn là Y"*).
  - ❌ CẤM các câu chốt kịch tính (*"Đó mới là thắng lợi thực sự"*, *"Bản chất sống còn"*).
  - ❌ CẤM các câu dạo đầu rườm rà (*"Trong thế giới công nghệ phát triển như vũ bão hiện nay..."*, *"Hãy cùng đi sâu vào..."*).
- **Tiêu đề súc tích, ngắn gọn (6 - 10 từ):**
  - ❌ Tránh tiêu đề giật gân hoặc viết nguyên câu văn rườm rà dài dòng.
  - ✅ **Công thức đặt tiêu đề chuẩn theo chuyên đề:**
    - **`sua-loi/` (`SL-xxx`):** `[Lỗi / Hành vi] + [Nguyên nhân / Vị trí]`  
      *Ví dụ:* `[SL-002] Xử Lý Lỗi Vỡ Layout & Mất Dữ Liệu Web`, `[SL-003] Lỗi Lệch Mốc Ô Do Mất Cache LocalStorage`.
    - **`hoc-hoi/` (`HH-xxx`):** `[Khái niệm cốt lõi] + [Phạm vi / Ứng dụng]`  
      *Ví dụ:* `[HH-001] Khái Niệm Cốt Lõi: Chatbot, Agent & LLM`, `[HH-002] Chỉ Số Cốt Lõi Google Ads & Thực Tế`.
    - **`kinh-nghiem/` (`KN-xxx`):** `[Hành động / Quy trình] + [Đối tượng]`  
      *Ví dụ:* `[KN-001] Google Ads Cho Traveloka & Trip.com`, `[KN-003] Lọc Từ Khóa Phủ Định & N-Gram Search Terms`.

---

## 2. Tiêu Chí Phân Loại & Phân Định Ranh Giới (3 Thư Mục)

Mọi bài viết PHẢI nằm đúng một trong 3 thư mục sau:

| Thư mục | Mã ID | Bản chất (What & Why) | Mục đích sử dụng | Ví dụ điển hình |
| :--- | :---: | :--- | :--- | :--- |
| **`kinh-nghiem/`** | `KN-xxx` | **Quy trình & Phương pháp thực chiến (How-to & SOP)**<br>Công thức, checklist, bảng cấu hình mẫu. | Mở ra làm theo ngay không cần tư duy lại từ đầu. | `KN-001` (Ads Traveloka), `KN-004` (Kiểm soát AI). |
| **`sua-loi/`** | `SL-xxx` | **Sự cố kỹ thuật & Khắc phục (Post-mortems & Troubleshooting)**<br>Triệu chứng $\rightarrow$ Root cause $\rightarrow$ Code Diff $\rightarrow$ Phòng ngừa. | Tra cứu khi hệ thống hỏng hoặc gặp bug cụ thể. | `SL-001` (Render KaTeX), `SL-003` (Lệch LocalStorage). |
| **`hoc-hoi/`** | `HH-xxx` | **Khái niệm, Lý thuyết & R&D (TIL & Deep-dive)**<br>Định nghĩa, so sánh ranh giới công nghệ, kiến trúc bên trong. | Giúp hiểu đúng bản chất để ra quyết định kiến trúc. | `HH-001` (Hệ sinh thái LLM), `HH-002` (Chỉ số Ads). |

> **Decision Flow nhanh:**
> 1. Có lỗi kỹ thuật cụ thể vừa xảy ra cần sửa không? $\rightarrow$ **`sua-loi/` (`SL-xxx`)**.
> 2. Có phải quy trình từng bước / checklist / bảng mẫu để làm theo không? $\rightarrow$ **`kinh-nghiem/` (`KN-xxx`)**.
> 3. Có phải kiến thức nền tảng / so sánh công nghệ / nguyên lý không? $\rightarrow$ **`hoc-hoi/` (`HH-xxx`)**.

---

## 3. Quy Tắc Gom Tri Thức (Topic Consolidation)

- **CẤM xé nhỏ kiến thức thành từng mẩu vụn:** Không tạo file cho từng câu hỏi lẻ tẻ trong hội thoại.
- **Rà soát bài cũ trước khi tạo mới (In-place Update):**
  - Trước khi tạo file mới, AI bắt buộc kiểm tra xem chủ đề đó đã có file chuyên đề nào chưa.
  - Nếu **ĐÃ CÓ**: Đọc file hiện tại, bổ sung vào các mục tương ứng trong file đó.
  - Nếu **CHƯA CÓ**: Tạo một bài hoàn chỉnh bao quát từ: Bản chất $\rightarrow$ Cấu hình $\rightarrow$ Thao tác $\rightarrow$ Xử lý sự cố.

---

## 4. Định Danh & Đặt Tên File

- **Mã chuyên đề:** Đặt mã rõ ràng theo danh mục (`KN-001`, `SL-001`, `HH-001`).
- **Tên file ngắn gọn (Kebab-case):** Dùng 2-4 từ khóa cốt lõi, dễ nhớ, dễ gõ tìm kiếm.
  - ❌ *Xấu:* `kn-001-cam-nang-thuc-chien-google-ads-khi-khong-can-thiep-website.md`
  - ✅ *Chuẩn:* `kn-001-google-ads-blackbox.md`, `sl-001-render-markdown-katex.md`

---

## 5. Quy Chuẩn Metadata Đầu File

Mỗi bài viết markdown bắt buộc có khối thông tin đầu bài:

```markdown
# [MÃ-BÀI] Tên Tiêu Đề Bài Viết Ngắn Gọn

- **Chủ đề:** [Tên chủ đề 1-2 từ]
- **Ngày ghi:** YYYY-MM-DD
- **Mức độ quan trọng / ảnh hưởng:** ⭐⭐⭐ (hoặc High / Medium)
> **Tags:** tag-chinh, tag-phu, tag-hanh-dong
```

1. **Chủ đề (Topic):** Cực kỳ ngắn gọn (1 - 2 từ), ví dụ: `Google Ads`, `Affiliate`, `Kỹ thuật`, `AI`.
2. **Tags:** Bắt buộc đối soát với từ điển [`TAGS-TAXONOMY.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TAGS-TAXONOMY.md):
   - Chữ thường, `kebab-case`, không dấu.
   - Gắn từ 2 đến 5 tags theo công thức 3 lớp: *(Lĩnh vực $\rightarrow$ Khái niệm/Kỹ thuật $\rightarrow$ Hành động)*.

---

## 6. Checklist Kiểm Duyệt Trước Khi Lưu (Pre-commit Checklist)

- [ ] Bài viết đã nằm đúng thư mục (`kinh-nghiem`, `sua-loi`, hoặc `hoc-hoi`).
- [ ] Đã kiểm tra xem có bài cũ cùng chủ đề để update in-place chưa.
- [ ] Tiêu đề và tên file ngắn gọn, không có từ ngữ quảng cáo / AI cliché.
- [ ] Metadata đầu bài có đủ: Tiêu đề, Mã ID, Chủ đề (1-2 từ), Ngày ghi, Tags.
- [ ] Tags đã được đối soát với [`TAGS-TAXONOMY.md`](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TAGS-TAXONOMY.md).
- [ ] Đã chạy `node build-data.js` để kiểm tra parse và đồng bộ sang web reader.
