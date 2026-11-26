# CÁC TEMPLATE BÀI VIẾT MẪU CHUẨN HÓA (TEMPLATES.md)

Tài liệu này tổng hợp toàn bộ các khung mẫu (Templates) chuẩn của 3 danh mục bài viết trong **DevVault**. Khi viết bài mới, chỉ cần sao chép khung mẫu tương ứng và điền nội dung.

> [!NOTE]
> Bắt buộc đối soát với [WRITING-GUIDE.md](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/WRITING-GUIDE.md) và [TAGS-TAXONOMY.md](file:///E:/DevSpace/Main_Projects/DevVault/docs/standards/TAGS-TAXONOMY.md) khi gắn Metadata và Tags.

---

## 1. Mẫu Bài Sửa Lỗi (Post-Mortem / Bug Fix) - `sua-loi/SL-xxx`

```markdown
# [SL-xxx] [Tên sự cố / lỗi kỹ thuật ngắn gọn]

- **Chủ đề:** [Kỹ thuật | Google Ads | AI | Hệ thống...]
- **Ngày ghi:** YYYY-MM-DD
- **Môi trường & Phiên bản:** OS, Node.js/Python version, Package version...
- **Mức độ ảnh hưởng:** Critical | High | Medium | Low
- **Tags:** ui, bug-fix, localstorage

---

### 1. Hiện Tượng & Triệu Chứng (Symptom & Feedback Loop)
> *Trích dẫn chính xác log lỗi, mã trạng thái HTTP hoặc câu lệnh chạy bị fail.*

```text
[Dán chính xác log lỗi hoặc thông báo lỗi tại đây]
```

- **Kịch bản tái hiện tối thiểu (Minimal Reproducible Scenario):**
```bash
# Câu lệnh hoặc thao tác tối thiểu gây ra lỗi
```

---

### 2. Nguyên Nhân Gốc Rễ (Root Cause)
*Giải thích cơ chế cốt lõi khiến lỗi phát sinh (không đoán mò hay nói chung chung).*

- **Bản chất kỹ thuật:** ...
- **Yếu tố kích hoạt:** ...

---

### 3. Giải Pháp & Khắc Phục (Resolution & Code Diff)

#### A. Cách sửa trực tiếp (The Fix)
```diff
- // Code hoặc cấu hình gây lỗi
+ // Code hoặc cấu hình đã sửa chuẩn
```

#### B. Kiểm chứng sau khi sửa (Verification)
- Chạy lại câu lệnh ở mục 1: kết quả chuyển từ FAIL sang PASS.

---

### 4. Checklist Phòng Ngừa & Bài Học Hồi Quy (Prevention & Regression)
- [ ] **Rào chắn tự động:** Bổ sung test / lint / type-check để bắt lỗi nếu lặp lại.
- [ ] **Lưu ý trong tài liệu / config:** ...
- ⚠️ **Cạm bẫy:** Điểm dễ làm sai khiến lỗi quay trở lại.
```

---

## 2. Mẫu Bài Kinh Nghiệm Thực Chiến (How-to & SOP) - `kinh-nghiem/KN-xxx`

```markdown
# [KN-xxx] [Tên quy trình / kinh nghiệm thực chiến ngắn gọn]

- **Chủ đề:** [Google Ads | Affiliate | Kỹ thuật | AI...]
- **Ngày ghi:** YYYY-MM-DD
- **Tags:** google-ads, search-terms, optimization
- **Mức độ quan trọng:** ⭐⭐⭐

---

### 1. Bối cảnh & Động lực (Context)
*Tình huống thực tế đòi hỏi phải thiết lập quy trình hoặc kinh nghiệm này. Trình bày ngắn gọn, đi thẳng vào vấn đề.*

---

### 2. Các phương án & Lý do lựa chọn (Trade-offs & Decision)
- **Phương án đã chọn:** ...
  - *Ưu điểm thực tế:* ...
  - *Hạn chế / Đánh đổi:* ...
- **Phương án bị loại bỏ:** ...
  - *Lý do không chọn:* ...

---

### 3. Quy trình thực hiện chuẩn (Actionable Checklist)
- [ ] **Bước 1 (Chuẩn bị):** ...
- [ ] **Bước 2 (Thực thi):** ...
- [ ] **Bước 3 (Kiểm tra & Bàn giao):** ...

---

### 4. Bài học xương máu (Pitfalls & Pro-tips)
- ⚠️ **Cạm bẫy cần tránh (Pitfalls):** Những điểm dễ sai sót nhất trong thực tế.
- 💡 **Mẹo tăng tốc (Pro-tips):** Cách làm tắt an toàn hoặc công cụ hỗ trợ.
```

---

## 3. Mẫu Bài Nghiên Cứu / Khái Niệm Cốt Lõi (TIL / Concept) - `hoc-hoi/HH-xxx`

```markdown
# [HH-xxx] [Tên khái niệm / kiến thức nền tảng ngắn gọn]

- **Chủ đề:** [AI | Google Ads | Kỹ thuật | Affiliate...]
- **Ngày ghi:** YYYY-MM-DD
- **Tags:** ai, llm, rag
- **Mức độ quan trọng:** ⭐⭐⭐

---

### 1. Khái Niệm & Bản Chất Cốt Lõi (Core Concepts)
*Giải thích trực diện bản chất khái niệm là gì (What is it) bằng ngôn ngữ kỹ thuật gãy gọn, không ví von hoa mỹ, không văn phong quảng cáo.*

---

### 2. So Sánh & Phân Biệt Ranh Giới (Comparison & Boundaries)
*So sánh khái niệm này với các khái niệm tương đương hoặc dễ gây nhầm lẫn.*

| Khái niệm | Bản chất | Khác biệt mấu chốt |
| :--- | :--- | :--- |
| **Khái niệm A** | ... | ... |
| **Khái niệm B** | ... | ... |

---

### 3. Cơ Chế Hoạt Động (How It Works)
*Giải thích luồng hoạt động, cấu tạo hoặc kiến trúc bên trong (dùng Flowchart Mermaid hoặc bảng tóm tắt nếu cần).*

---

### 4. Bản Đồ Ứng Dụng (When To Use What)
- **Khi nào nên dùng A:** ...
- **Khi nào nên dùng B:** ...
- **Hiểu lầm thường gặp (Common Misconceptions):** ...
```
