---
id: CD-005
title: "Ứng dụng AI thực chiến: Phân tích báo cáo Search Terms và tự động sinh Negative Keywords"
topic: "AI"
date: "2026-11-25"
author: "Đội ngũ Vận hành"
tags: ["ai", "google-ads", "prompt-engineering", "automation", "negative-keywords", "gemini"]
---

# Ứng dụng AI thực chiến: Phân tích Search Terms & Sinh Negative Keywords

## 1. Bối cảnh & Vấn đề thực tế

Trong việc chạy Google Ads (Search/Shopping kéo Affiliate), việc đọc báo cáo **Search Terms** (Cụm từ tìm kiếm) tiêu tốn từ 30 – 60 phút mỗi ngày. Các vấn đề thường gặp:

- **Khối lượng dữ liệu lớn:** Hàng nghìn truy vấn mỗi tuần, đọc thủ công bằng mắt thường dễ bỏ sót các cụm từ đốt tiền nhưng không chuyển đổi.
- **Dùng AI kiểu chung chung (AI Slop):** Prompt sơ sài như *"Hãy lọc từ khóa phủ định từ file này giúp tôi"* thường sinh ra kết quả sai lệch, phủ định nhầm từ khóa chuyển đổi hoặc đưa ra danh sách từ khóa quá chung chung.
- **Mục tiêu:** Ứng dụng các mô hình LLM (như Gemini 1.5 Pro / Claude 3.5 Sonnet / ChatGPT) theo quy trình chuẩn (SOP), có cấu trúc dữ liệu JSON đầu vào/đầu ra rõ ràng để phân loại tự động và đưa thẳng vào Google Ads Editor mà không cần format lại.

---

## 2. Nguyên tắc "3 Không" khi dùng AI trong Ads

```
┌─────────────────────────────────────────────────────────────┐
│             NGUYÊN TẮC VÀNG KHI PROMPT CHO ADS              │
├─────────────────────────────────────────────────────────────┤
│ 1. KHÔNG đưa dữ liệu thô chưa lọc (Format trước thành CSV)  │
│ 2. KHÔNG để AI tự đoán tiêu chí (Quy định ngưỡng Clicks/CPC)│
│ 3. KHÔNG chấp nhận text tự do (Bắt buộc trả về JSON/Code)   │
└─────────────────────────────────────────────────────────────┘
```

1. **Không nạp toàn bộ file xuất từ Google Ads:** File export từ Google Ads có nhiều cột rác (Impressions, Network, Search term match type...). Chỉ trích xuất 4 cột: `Search Term`, `Clicks`, `Cost`, `Conversions`.
2. **Không để AI tự định nghĩa "từ khóa xấu":** Bạn phải đưa ra ngưỡng định lượng cụ thể:
   - Truy vấn có Clicks $\ge 5$ và Conversions $= 0$.
   - Truy vấn chứa ý định sai lệch (tìm việc làm, tải app, hack, lừa đảo, đăng nhập, địa chỉ cửa hàng...).
3. **Bắt buộc đầu ra chuẩn dạng danh sách đối sánh cụm từ `"[từ khóa]"` hoặc `"[từ]"`:** Tiết kiệm thời gian copy/paste trực tiếp vào Shared Negative List.

---

## 3. Hệ thống Prompt chuẩn (Production-Ready)

### Bước 1: Trích xuất & tinh gọn dữ liệu đầu vào (Input)

Chỉ copy dữ liệu dạng bảng đơn giản (khoảng 30 - 50 dòng có cost cao nhất chưa ra đơn):

```csv
Search Term,Clicks,Cost,Conversions
voucher shopee 50k hom nay,12,45000,0
tuyen dung shopee affiliate,8,32000,0
cach hack xu shopee 2026,15,58000,0
dien thoai xiaomi 14 ultra gia re,9,63000,1
tong dai ho tro nguoi ban shopee,6,24000,0
ma giam gia shopee cho don 0 dong,14,52000,0
```

### Bước 2: System Prompt & Task Prompt tối ưu

Dán đoạn Prompt sau vào Gemini (hoặc khung chat AI tích hợp sẵn trên Cẩm Nang):

```markdown
Bạn là chuyên gia Google Ads Optimization & Search Query Analyst thực chiến.

Nhiệm vụ: Phân tích danh sách Search Terms bên dưới và trích xuất danh sách Từ khóa phủ định (Negative Keywords) cấp độ Cụm từ (Phrase Match) hoặc Từ đơn (Broad Negatives).

Quy tắc phân loại:
1. Ý định tìm việc / Tuyển dụng: phủ định các từ như [tuyen dung], [viec lam], [hr].
2. Ý định hỗ trợ kỹ thuật / CSKH: phủ định [tong dai], [hotline], [khieu nai], [dang nhap].
3. Ý định gian lận / Hack / Miễn phí phi lý: phủ định [hack], [crack], [mod apk], [lua dao].
4. KHÔNG ĐƯỢC phủ định các truy vấn mang ý định mua hàng (commercial/transactional) như [voucher], [ma giam gia], tên model sản phẩm dù chưa có chuyển đổi trong đợt này.

Định dạng trả về duy nhất (Markdown Code Block, không giải thích dài dòng):
```
[loại ý định] - từ_cần_phủ_định
```
```

### Kết quả mẫu AI trả về chuẩn xác:

```text
# Negative Keywords - Phrase Match
"tuyen dung"
"viec lam"
"hack"
"mod apk"
"tong dai"
"hotline"
"khieu nai"
```

---

## 4. SOP Hàng tuần: Quy trình tương tác với AI

- [ ] **Bước 1 (Thứ 2 hàng tuần):** Tải báo cáo Search Terms 7 ngày gần nhất từ Google Ads.
- [ ] **Bước 2:** Lọc các truy vấn có Chi phí $\ge 30.000\text{ VNĐ}$ nhưng Conversions $= 0$.
- [ ] **Bước 3:** Sao chép tối đa 100 dòng truy vấn tiêu biểu vào Prompt phân loại.
- [ ] **Bước 4:** Kiểm tra nhanh (Sanity Check) danh sách AI đề xuất để tránh phủ định nhầm từ khóa ra tiền.
- [ ] **Bước 5:** Nạp danh sách đã duyệt vào **Negative Keyword List** dùng chung cho toàn bộ Chiến dịch.
- [ ] **Bước 6:** Lưu lại các pattern mới phát hiện vào tài liệu hướng dẫn team.

---

## 5. Mẹo nâng cao: Dùng AI viết Script Google Ads tự động

Ngoài việc phân tích thủ công bằng chat, bạn có thể yêu cầu AI viết **Google Ads Script** để tự động gắn nhãn (Label) cho các truy vấn nghi vấn:

> **Gợi ý Prompt:**
> *"Hãy viết một Google Ads Script (JavaScript) quét tất cả các Search Query trong 7 ngày qua có Clicks > 5 và Conversions = 0, nếu chứa bất kỳ từ nào trong mảng `['tuyen dung', 'tong dai', 'hack', 'login']` thì gửi email cảnh báo danh sách đó cho tôi."*

Cách làm này chuyển đổi hoàn toàn từ tư duy **"làm thủ công"** sang **"AI-Assisted Operations"**, giải phóng thời gian để tập trung tối ưu Landing Page và mở rộng quy mô chiến dịch.
