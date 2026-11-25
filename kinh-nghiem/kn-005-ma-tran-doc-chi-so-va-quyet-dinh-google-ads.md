# Ma Trận Đọc Chỉ Số & Ra Quyết Định Tối Ưu Google Ads

> **Mã:** `KN-005`  
> **Chủ đề:** Google Ads  
> **Áp dụng:** Đọc chuỗi chỉ số đa tầng theo phễu và ra quyết định can thiệp tài khoản chuẩn xác.  
> **Mục tiêu:** Tránh nhìn nhầm số liệu đơn lẻ; biết chính xác khi nào nên scale ngân sách, ép giá thầu hay phủ định từ khóa.  
> **Ngày ghi:** 2026-11-25  
> **Tags:** google-ads, decision-matrix, optimization, cpa, roas, search-lost-is

---

## 1. Nguyên Tắc Phân Tích Chuỗi Đa Tầng (Funnel Dependency)

Tài liệu này nối tiếp bài nghiên cứu lý thuyết **[HH-002: Các Chỉ Số Cốt Lõi Trong Google Ads]**, chuyển hóa định nghĩa kỹ thuật thành **quy trình đọc số đa tầng và ma trận hành động thực chiến**.

Nguyên tắc bất biến: **Không bao giờ ra quyết định dựa trên một chỉ số đơn lẻ**. Luôn đọc theo cặp hoặc chuỗi 3 chỉ số để tìm đúng điểm nghẽn (Bottleneck):

```mermaid
flowchart TD
    A["Tầng 1: Hiển thị (Impr / Lost IS)"] -->|"Đủ hiển thị?"| B["Tầng 2: Thu hút (CTR / Clicks)"]
    B -->|"Lưu lượng chất lượng?"| C["Tầng 3: Chi phí & Giá thầu (CPC / Cost)"]
    C -->|"Có khách hàng?"| D["Tầng 4: Chuyển đổi (CVR / CPA)"]
    D -->|"Có lợi nhuận ròng?"| E["Tầng 5: Kinh doanh (ROAS / P&L)"]
```

> [!IMPORTANT]
> - Nếu **Tầng 4 (CPA/ROAS)** đang tốt: Ưu tiên tìm cách mở rộng quy mô (Scale).
> - Nếu **Tầng 4** xấu: Lần ngược lên Tầng 3 $\rightarrow$ Tầng 2 $\rightarrow$ Tầng 1 để bắt đúng bệnh, tuyệt đối không vội vàng giảm giá thầu bừa bãi.

---

## 2. Ma Trận Quyết Định Hành Động Nhanh (Decision Matrix)

| Chuỗi tín hiệu kết hợp | Chẩn đoán nguyên nhân | Hành động chuẩn hóa (SOP Action) | Mức độ ưu tiên |
| :--- | :--- | :--- | :--- |
| **Search Lost IS (Budget) > 30%**<br>và **CPA < Ngưỡng mục tiêu** | Chiến dịch đang sinh lời tốt nhưng bị bóp nghẹt vì cạn tiền trong ngày. | Tăng ngân sách ngày thêm **15% – 20%**. Không tăng quá 25%/ngày để tránh thuật toán học lại (Learning Phase). | **Cực cao (Scale)** |
| **Search Lost IS (Rank) > 40%**<br>kèm **CTR < 3%** | Quảng cáo không được ưu tiên hiển thị do Ad Relevance hoặc CTR kỳ vọng quá thấp. | Sửa lại dòng Tiêu đề (Headline), ghim từ khóa chính xác vào Headline 1. Bổ sung đầy đủ 4 sitelinks và callouts. | **Cao** |
| **CTR cao (> 8%)**<br>nhưng **CVR cực thấp (< 1%)** | Tiêu đề mồi chài click tốt nhưng nội dung Landing Page không khớp hoặc trải nghiệm trang tệ. | Kiểm tra lại tính đồng nhất giữa mẫu quảng cáo và Landing Page (Message Match). Tối ưu tốc độ tải trang di động. | **Cao** |
| **CPA tăng vọt (> 150%)**<br>nhưng **CVR không đổi** | Giá click (CPC) bị đẩy lên cao do đối thủ cạnh tranh giá thầu hoặc đổi chiến lược Smart Bidding. | Đặt trần giá thầu tối đa (Bid Cap / Max CPC Limit) hoặc chuyển sang Target CPA với ngưỡng thực tế. | **Trung bình** |
| **Cost tăng mạnh**<br>nhưng **Conversions = 0** | Lưu lượng rác từ các cụm tìm kiếm mở rộng không liên quan (Search Query Drift). | Mở ngay báo cáo Search Terms $\rightarrow$ Lọc cụm từ ngốn tiền $\rightarrow$ Phủ định chính xác `[từ khóa]` hoặc cụm `"[từ khóa]"`. | **Khẩn cấp** |

---

## 3. Checklist Tối Ưu Hóa Định Kỳ (Daily & Weekly SOP)

Áp dụng quy trình kiểm tra thực chiến theo thứ tự từng bước:

- [ ] **1. Cảnh báo ngân sách:** Chiến dịch sinh lời có bị chạm trần ngân sách trước 17h hàng ngày không?
- [ ] **2. Search Terms Report:** Rà soát 20 cụm từ tìm kiếm tốn tiền nhất tuần qua, phủ định các truy vấn lệch intent.
- [ ] **3. Biến động CPA / ROAS:** Đánh giá hiệu quả theo chu kỳ 7 ngày (loại trừ 2 ngày gần nhất do độ trễ ghi nhận Conversion Lag).
- [ ] **4. Điểm chất lượng (Quality Score):** Lọc các từ khóa có QS $\le$ 5/10 để viết lại ad copy hoặc đổi URL trang đích.
- [ ] **5. Trạng thái tiện ích mở rộng (Assets):** Đảm bảo các sitelink, chú thích, hình ảnh không bị từ chối phê duyệt (Disapproved).
- [ ] **6. Nhật ký tối ưu (Change Log):** Ghi nhận rõ ngày, chỉ số trước khi đổi và hành động vừa thực hiện.
