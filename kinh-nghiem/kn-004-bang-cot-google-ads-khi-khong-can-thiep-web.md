# [KN-004] Thiết Lập Bảng Cột Google Ads Chuyên Dụng Khi Không Thể Can Thiệp Website

> **Mã tài liệu:** KN-004  
> **Chuyên mục:** Kinh nghiệm / Quy trình thực chiến  
> **Chủ đề:** Google Ads Columns Setup for Non-Access Web Campaigns  
> **Ngày ghi nhận:** 2026-11-23  
> **Trạng thái:** Hoàn thành  
> **Tags:** `google-ads`, `custom-columns`, `preset`, `no-web-access`, `traffic-quality`

---

## 1. Tên bảng cột đề xuất (Preset Column Name)

Để dễ dàng phân biệt ngay trên giao diện danh sách bộ cột của Google Ads và không bị nhầm lẫn với các tài khoản có đo chuyển đổi web:

- **Tên tiếng Việt đề xuất:**  
  `[No-Web] Kiểm Soát Click & Chất Lượng Lưu Lượng`  
  *(hoặc ngắn gọn: `[No-Web] Traffic & Call Control`)*
- **Tên tiếng Anh đề xuất:**  
  `[No-Web] High-Intent Traffic & Calls`

> **Mẹo nhận diện:** Luôn để tiền tố `[No-Web]` ở đầu tên. Khi mở danh sách Custom Columns, bạn sẽ nhận biết ngay đây là bộ cột chuyên dụng, không đòi hỏi nhìn các chỉ số `Conversions/CPA`.

---

## 2. Các chỉ số cốt lõi BẮT BUỘC quan tâm (Và lý do)

Khi web là "hộp đen" (Black-box), bạn không thể tối ưu ở đáy phễu (mua hàng/điền form), do đó bạn phải tối ưu cực kỳ khắt khe ở **miệng phễu (Traffic & Chi phí)** và **hành động cuộc gọi ngoại vi**:

1. **Số cuộc gọi (Phone calls & Phone impressions):**
   - Hành vi chuyển đổi ngoại vi duy nhất mà Google tự đo được 100% chính xác khi bạn gắn số hotline vào tiện ích gọi hoặc Call Ads.
2. **CPC trung bình (Avg. CPC) & Chi phí (Cost):**
   - Đảm bảo bạn không mua click với giá "cắt cổ" khi chưa biết khách vào web có mua hay không.
3. **CTR (Tỷ lệ nhấp chuột):**
   - Khẳng định tiêu đề quảng cáo có đúng insight người tìm kiếm hay không.
4. **Search Impr. share (Tỷ lệ hiển thị tìm kiếm) & Search lost IS (rank):**
   - Cho biết bạn đang chiếm bao nhiêu % thị phần của các từ khóa vàng và có đang bị đối thủ đè bẹp về thứ hạng hiển thị không.
5. **Quality Score (Điểm chất lượng) & 2 cột thành phần:**
   - *Độ liên quan của quảng cáo (Ad relevance)*
   - *CTR dự kiến (Expected CTR)*
   - *(Bỏ qua đánh giá Trang đích vì không sửa được, chỉ tập trung kéo 2 chỉ số này lên "Above Average" để giảm giá thầu CPC).*

---

## 3. Bảng thiết lập thứ tự cột chi tiết (Bản thiết kế áp dụng ngay)

Khi vào Google Ads $\rightarrow$ **Cột (Columns)** $\rightarrow$ **Sửa đổi cột (Modify columns)**, bạn chọn và kéo thả đúng theo thứ tự sau:

| Thứ tự | Tên cột (Giao diện EN) | Tên cột (Giao diện VI) | Nhóm cột | Ý nghĩa hành động |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Campaign / Ad group** | Chiến dịch / Nhóm QC | Cơ bản | Tên đối tượng phân tích |
| **2** | **Status** | Trạng thái | Quản trị | Đang chạy, Hết tiền hay Bị từ chối mẫu tin |
| **3** | **Budget** | Ngân sách | Chi phí | Ngân sách ngày hiện tại |
| **4** | **Cost** | Chi phí | Chi phí | Tổng tiền đã cắn trong kỳ |
| **5** | **Phone calls** | Cuộc gọi điện thoại | Chuyển đổi ngoại vi | **Chỉ số kết quả số 1**: Số cuộc gọi nhận được |
| **6** | **PTR (Phone-through rate)** | Tỷ lệ gọi điện thoại | Hiệu quả gọi | Tỷ lệ người thấy số điện thoại và bấm gọi |
| **7** | **Clicks** | Số lượt nhấp | Lưu lượng | Lượng khách đổ về website |
| **8** | **Impressions** | Lượt hiển thị | Lưu lượng | Tần suất xuất hiện quảng cáo |
| **9** | **CTR** | Tỷ lệ nhấp chuột | Thu hút | Mẫu tin có đúng nhu cầu khách tìm không |
| **10** | **Avg. CPC** | CPC trung bình | Giá thầu | Kiểm soát giá mua 1 lượt click |
| **11** | **Search Impr. share** | Tỷ lệ hiển thị TK | Thị phần | Bạn phủ được bao nhiêu % nhu cầu tìm kiếm |
| **12** | **Search lost IS (rank)** | Mất hiển thị do thứ hạng | Cạnh tranh | Cần tăng giá thầu hoặc tối ưu lại tiêu đề |
| **13** | **Quality Score** *(tab Keywords)* | Điểm chất lượng | Sức khỏe | Đo thang điểm 1-10 để ép giá CPC rẻ xuống |
| **14** | **Ad relevance** *(tab Keywords)* | Độ liên quan QC | Tối ưu | Phải đạt "Trung bình" hoặc "Trên trung bình" |
| **15** | **Expected CTR** *(tab Keywords)* | CTR dự kiến | Tối ưu | Phải đạt "Trung bình" hoặc "Trên trung bình" |

---

## 4. Những chỉ số TUYỆT ĐỐI BỎ RA KHỎI BẢNG (Để đỡ rối mắt)

- ❌ **Conversions (Lượt chuyển đổi thông thường):** Bỏ ra vì web không gắn mã, số liệu luôn bằng 0.
- ❌ **Cost / conv. (CPA):** Bỏ ra vì không có ý nghĩa tính toán.
- ❌ **Conv. rate (Tỷ lệ chuyển đổi web):** Bỏ ra.
- ❌ **All conv. value / Cost (ROAS):** Bỏ ra vì không tracking được đơn hàng.
- ❌ **Landing page experience (Trải nghiệm trang đích):** Bỏ ra vì bạn không can thiệp được code hay tốc độ web.

---

## 5. Các bước lưu bộ cột trên Google Ads (Từng bước thao tác)

1. Mở màn hình **Chiến dịch (Campaigns)** hoặc **Nhóm quảng cáo (Ad groups)**.
2. Nhấp vào biểu tượng **Cột (Columns)** $\rightarrow$ chọn **Sửa đổi cột (Modify columns)**.
3. Bỏ tích các cột chuyển đổi web cũ. Tích chọn đủ các cột tại **Mục 3**.
4. Ở cột bên phải (Các cột đã chọn), kéo thả theo thứ tự từ trên xuống dưới.
5. Tích vào ô vuông ở góc dưới bên trái: **Lưu bộ cột của bạn (Save your column set)**.
6. Nhập tên: `[No-Web] Kiểm Soát Click & Cuộc Gọi`.
7. Bấm **Áp dụng (Apply)**.
