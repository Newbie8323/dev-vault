# Các Khái Niệm Cốt Lõi Về AI: Phân Biệt Chatbot, AI Agent & Hệ Sinh Thái LLM

> **Mã:** `HH-001`  
> **Chủ đề:** AI  
> **Áp dụng:** Phân biệt và làm chủ các công nghệ AI phổ biến (LLM, Chatbot, AI Agent, RAG, Fine-tuning).  
> **Mục tiêu:** Nắm vững ranh giới kỹ thuật giữa các khái niệm để chọn đúng công cụ cho bài toán công việc.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** ai, hoc-hoi, chatbot, ai-agent, llm, rag, function-calling

---

## 1. So Sánh Cốt Lõi: Chatbot vs. AI Agent

Rất nhiều người nhầm lẫn mọi công cụ AI đều là "Chatbot". Về bản chất kỹ thuật, sự khác biệt giữa Chatbot và AI Agent là **khả năng hành động (Actionability)**:

| Tiêu chí | Chatbot (Trợ lý trò chuyện) | AI Agent (Đặc vụ hành động) |
| :--- | :--- | :--- |
| **Bản chất** | Chỉ sinh văn bản (Text in $\rightarrow$ Text out). | Suy luận và thực thi tác vụ (Text in $\rightarrow$ Plan $\rightarrow$ Action $\rightarrow$ Output). |
| **Quyền can thiệp** | Không thể chạm vào máy tính hay thế giới thực. | Được cấp công cụ (Tools): Đọc/viết file, chạy lệnh terminal, gọi API, duyệt web. |
| **Quy trình làm việc** | Hỏi một câu $\rightarrow$ Trả lời một câu (1 bước). | Tự chia nhỏ bài toán thành nhiều bước, tự kiểm tra kết quả và tự sửa sai theo vòng lặp. |
| **Ví dụ thực tế** | Bản ChatGPT/Gemini miễn phí chỉ chat văn bản thông thường. | Cursor, GitHub Copilot Workspace, Antigravity Agent, Claude Computer Use. |

```
┌─────────────────────────────────────────────────────────────────┐
│                    SỰ TIẾN HÓA VỀ NĂNG LỰC                      │
├─────────────────────────────────────────────────────────────────┤
│ 1. LLM (Não bộ)        : Chỉ chứa tri thức từ dữ liệu huấn luyện│
│ 2. Chatbot (Giao diện) : Cung cấp khung chat để hỏi đáp văn bản │
│ 3. AI Agent (Hành động): Có Não bộ + Tay chân (Tools & Terminal)│
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Các Khái Niệm Phổ Biến Trong Hệ Sinh Thái AI

### 2.1. LLM (Large Language Model - Mô hình ngôn ngữ lớn)
- **Định nghĩa:** Là "bộ não" tính toán nền tảng (ví dụ: GPT-4o, Claude 3.5 Sonnet, Gemini 1.5 Pro).
- **Cách hiểu đơn giản:** LLM giống như một thư viện khổng lồ đã nén toàn bộ văn bản của nhân loại. Nó rất giỏi tóm tắt, dịch thuật, lập luận logic và sinh mã code.

### 2.2. Token & Context Window (Cửa sổ ngữ cảnh)
- **Token:** Đơn vị đo lường cơ bản mà AI đọc và xuất ra (1 token $\approx$ 0.75 từ tiếng Anh, hoặc khoảng 1-2 ký tự tiếng Việt).
- **Context Window:** Dung lượng bộ nhớ RAM của một phiên chat.
  - *Ví dụ:* Gemini 1.5 Pro có cửa sổ ngữ cảnh 1 triệu - 2 triệu token (đọc được nguyên cả cuốn bách khoa toàn thư hoặc cả repository code cùng lúc).
  - *Lưu ý:* Cửa sổ càng lớn thì AI càng đọc được nhiều, nhưng nếu nhồi quá nhiều rác, AI vẫn bị "loãng" và giảm độ chính xác.

### 2.3. RAG (Retrieval-Augmented Generation - Tìm kiếm bổ trợ)
- **Vấn đề:** Dữ liệu huấn luyện của LLM luôn có ngày hết hạn (Knowledge Cutoff) và không biết dữ liệu mật nội bộ công ty bạn.
- **Giải pháp RAG:** Khi bạn hỏi, hệ thống sẽ tự động tìm các tài liệu nội bộ liên quan nhất $\rightarrow$ Dán các tài liệu đó vào câu hỏi của bạn $\rightarrow$ Gửi cho LLM trả lời.
- **Ứng dụng:** Trợ lý ảo tra cứu tài liệu luật, cẩm nang nội bộ công ty, bot chăm sóc khách hàng dựa trên file PDF quy định.

### 2.4. Fine-tuning (Tinh chỉnh mô hình)
- **Định nghĩa:** Huấn luyện tiếp một mô hình AI sẵn có bằng tập dữ liệu chuyên ngành riêng biệt để nó nói theo văn phong hoặc định dạng đặc thù.
- **Phân biệt với Prompting:**
  - *Prompting:* Dạy AI qua hướng dẫn trực tiếp trong lúc chat (nhanh, rẻ, linh hoạt).
  - *Fine-tuning:* Nạp hẳn kiến thức vào trọng số mô hình (tốn kém, cần nhiều dữ liệu chuẩn, khó cập nhật).

### 2.5. Function Calling / Tool Calling (Gọi công cụ)
- **Định nghĩa:** Khả năng LLM tự nhận biết khi nào cần dùng đến phần mềm ngoài.
- *Ví dụ:* Bạn hỏi *"Thời tiết Hà Nội hôm nay thế nào?"*. LLM không thể tự biết thời tiết lúc này, nhưng nó sẽ xuất ra một lệnh: `call_tool: get_weather(city="Hanoi")`. Sau khi hệ thống chạy lệnh và trả kết quả về, LLM mới tổng hợp thành câu trả lời cho bạn.

---

## 3. Bản Đồ Chọn Công Cụ: Khi Nào Dùng Gì?

| Nhu cầu công việc | Công nghệ phù hợp | Công cụ đề xuất |
| :--- | :--- | :--- |
| Viết email, dịch thuật, tóm tắt đoạn văn, giải thích khái niệm | **Chatbot thuần túy** | ChatGPT, Claude.ai, Gemini Web |
| Tra cứu cẩm nang, tài liệu PDF nội bộ không được để lộ ra ngoài | **RAG / Local Knowledge Base** | NotebookLM, Dify, AnythingLLM |
| Viết code, tự động sửa lỗi dự án, chạy lệnh build, kiểm thử tự động | **AI Coding Agent** | Cursor, Antigravity, Roo Code / Cline |
| Tự động hóa quy trình nghiệp vụ (quét báo cáo ads, gửi email báo cáo) | **Multi-Agent / Workflows** | n8n + AI, CrewAI, LangGraph |

---

## 4. Tóm Tắt 3 Điều Cần Nhớ

1. **Đừng bắt Chatbot làm việc của Agent:** Không thể bắt một chatbot thông thường tự vào database sửa dữ liệu hoặc tự commit code lên Git.
2. **Agent càng mạnh thì kiểm soát càng phải chặt:** Vì Agent có quyền chạy lệnh và sửa file, người dùng bắt buộc phải rà soát `git diff` trước khi chấp nhận thay đổi.
3. **Prompting là giải pháp đầu tiên:** Trước khi nghĩ đến những thứ đắt đỏ như Fine-tuning hay xây hệ thống RAG phức tạp, hãy học cách viết tài liệu quy chuẩn (`AGENTS.md`) và prompt rõ ràng.
