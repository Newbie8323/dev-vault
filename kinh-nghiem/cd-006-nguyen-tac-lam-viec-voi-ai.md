---
id: CD-006
title: "Nguyên tắc làm việc với AI: Lưu ý cốt lõi, Prompting và kiểm soát Agent"
topic: "AI"
date: "2026-11-25"
author: "Đội ngũ Vận hành"
tags: ["ai", "quy-tac", "agents", "prompting", "anti-slop", "bao-mat"]
---

# Nguyên tắc làm việc với AI: Lưu ý cốt lõi, Prompting & Kiểm soát Agent

Tài liệu quy định các nguyên tắc, lưu ý cốt lõi và phương pháp làm việc hiệu quả với các công cụ AI (Gemini, Claude, ChatGPT, Cursor, GitHub Copilot, Roo/Cline hay Antigravity Agent) nhằm tối ưu hiệu suất, tránh ảo giác (Hallucination) và bảo mật tuyệt đối dữ liệu dự án.

---

## 1. Lưu ý sống còn: "3 Không & 3 Phải"

```
┌────────────────────────────────────────────────────────────────────────┐
│                   BẢNG NGUYÊN TẮC CỐT LÕI VỚI AI                       │
├───────────────────────────────────┬────────────────────────────────────┤
│              3 KHÔNG              │               3 PHẢI               │
├───────────────────────────────────┼────────────────────────────────────┤
│ 1. Không giao phó mù quáng        │ 1. Phải cô lập ngữ cảnh rõ ràng   │
│ 2. Không để lộ Secret/API Key     │ 2. Phải có tiêu chí nghiệm thu     │
│ 3. Không chấp nhận văn mẫu rác    │ 3. Phải đọc diff trước khi chấp nhận│
└───────────────────────────────────┴────────────────────────────────────┘
```

### 1.1. Ba điều tuyệt đối KHÔNG:
1. **Không giao phó mù quáng (Zero Blind Trust):** AI chỉ dự đoán token tiếp theo có xác suất cao nhất. Khi viết logic tính toán tiền nong, P&L, giá thầu ads hay cấu hình hệ thống, AI hoàn toàn có thể tự bịa ra tham số (hallucination).
2. **Không để lộ Secret / API Key (Zero Secret Leakage):** 
   - Tuyệt đối không copy file `.env`, mật khẩu DB, Google Ads Refresh Token hay Cookies nội bộ ném vào khung chat AI công cộng.
   - Khi cần AI viết code hoặc debug, thay thế các giá trị thật bằng `YOUR_API_KEY` hoặc dùng biến môi trường.
3. **Không nhận văn phong rác (Anti-AI Slop):** 
   - Không cho phép AI trả lời dài dòng bằng các văn mẫu sáo rỗng (*"Trong kỷ nguyên 4.0...", "Hãy cùng tôi khám phá...", "Không chỉ là A mà còn là B..."*).
   - Yêu cầu AI vào thẳng trọng tâm, đưa giải pháp, bảng thông số và checklist hành động.

### 1.2. Ba điều bắt buộc PHẢI:
1. **Phải cô lập ngữ cảnh (Context Isolation):** Cung cấp đúng và đủ file/dữ liệu liên quan. Cung cấp thừa thông tin vừa tốn token vừa làm AI loãng suy luận.
2. **Phải có tiêu chí nghiệm thu (Acceptance Criteria):** Nói rõ kết quả mong muốn: định dạng gì (JSON, Markdown, Code), giới hạn bao nhiêu từ, xử lý trường hợp lỗi (Edge Case) như thế nào.
3. **Phải đọc Diff trước khi xác nhận:** Dù AI tự động sửa code hoặc tạo file, luôn rà soát `git diff` trước khi commit hoặc chạy lệnh.

---

## 2. Cách thiết lập "File Luật" (System Instructions / AGENTS.md)

Để AI hoạt động ổn định và nhất quán, một file quy chuẩn (như `AGENTS.md`, `.cursorrules`, hay `CLAUDE.md`) đặt tại thư mục gốc là bắt buộc. File này cần chứa 4 phần:

| Thành phần | Mục đích | Ví dụ cụ thể |
| :--- | :--- | :--- |
| **Vai trò & Bối cảnh** | Định hình phong cách phản hồi | *"Bạn là Senior Software Engineer & Ads Specialist thực chiến. Trả lời súc tích, kỹ thuật, không hoa mỹ."* |
| **Quy tắc thao tác code** | Tránh làm hỏng source code | *"Luôn đọc file trước khi sửa; khi edit phải kèm 3-5 dòng context bao quanh; không xóa code cũ khi chưa hiểu."* |
| **Quy chuẩn định dạng** | Đảm bảo tính tương thích hệ thống | *"Dùng kebab-case cho tên file; metadata bắt buộc có id, title, topic; topic tối đa 1-2 từ."* |
| **Quy trình kiểm thử** | Tự động xác thực sau khi làm | *"Sau khi sửa file markdown, tự động chạy `node build-data.js` và kiểm tra lệnh git status."* |

---

## 3. Kỹ thuật Prompting thực chiến: Cấu trúc R-T-C-O

Khi ra lệnh cho AI, tránh viết câu cụt ngủn kiểu *"Sửa lỗi giúp tôi"* hay *"Tối ưu file này đi"*. Áp dụng công thức chuẩn **R-T-C-O**:

1. **Role (Vai trò):** AI đóng vai ai? (Chuyên gia bảo mật, QA kiểm thử, DevOps...).
2. **Task (Nhiệm vụ):** Mục tiêu hành động cụ thể cần đạt được là gì?
3. **Context (Bối cảnh/Dữ liệu):** Trạng thái hiện tại, đoạn code lỗi, log terminal hoặc file liên quan.
4. **Output format (Định dạng đầu ra):** Trả về code thuần, bảng so sánh hay checklist.

> **Ví dụ Prompt chuẩn:**
> *"Đóng vai QA Tester. Kiểm tra giúp tôi hàm tính ROI sau: `roi = (revenue - cost) / cost`. Bối cảnh: Khi `cost = 0`, hàm này sẽ bị lỗi chia cho 0. Hãy viết lại hàm bằng JavaScript xử lý ngoại lệ này và trả về đúng định dạng code block, không giải thích lý thuyết dạo đầu."*

---

## 4. Hướng dẫn làm việc với AI Coding Agents (Cursor / Antigravity / Cline)

Khi dùng các Agent có quyền tự đọc/viết file và chạy terminal:

```mermaid
flowchart TD
    A[Yêu cầu từ người dùng] --> B[AI đọc tài liệu & kiểm tra hiện trạng]
    B --> C[Lập kế hoạch các bước cụ thể]
    C --> D[Thực hiện sửa đổi từng phần nhỏ]
    D --> E[Chạy test tự động hoặc build script]
    E -->|Có lỗi| D
    E -->|Thành công| F[Review git diff & Hoàn tất]
```

### Các nguyên tắc quản trị Agent:
- **Chia nhỏ tác vụ (Task Decomposition):** Đừng yêu cầu *"Hãy viết lại toàn bộ frontend"*. Hãy chia thành: *"Bước 1: Cập nhật CSS thanh header"*, *"Bước 2: Viết hàm lọc tag"*.
- **Kiểm soát quyền Shell:** Cảnh giác với các lệnh xóa (`rm -rf`, `git reset --hard`, `DROP TABLE`). Yêu cầu AI giải thích trước khi chạy các lệnh phá hủy.
- **Tận dụng bộ nhớ ngữ cảnh (Compact Context):** Khi hội thoại kéo dài (hơn 20-30 lượt trao đổi), hãy yêu cầu tóm tắt/cô đọng (lệnh `/compact`) để tránh AI bị "lú" hoặc quên các ràng buộc ban đầu.

---

## 5. Checklist kiểm tra nhanh khi tương tác với AI

- [ ] **Bảo mật:** Đã loại bỏ mật khẩu, Private Key, Token, dữ liệu cá nhân (PII) khỏi câu hỏi chưa?
- [ ] **Ngữ cảnh:** Đã đính kèm file mẫu hoặc log lỗi tối thiểu cần thiết chưa?
- [ ] **Ràng buộc:** Đã chỉ định rõ định dạng đầu ra (JSON/Code/Bảng) chưa?
- [ ] **Thẩm định:** Đã tự mình đọc lại đoạn code hoặc logic AI vừa viết chưa?
- [ ] **Đồng bộ:** Đã chạy script build dữ liệu hoặc test tự động sau khi AI chỉnh sửa chưa?
