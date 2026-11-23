# Cẩm Nang Google Ads Cho Shopee Affiliate: Tối Ưu Chiến Dịch Bằng Offline Conversion Import (OCI)

> **Mã chuyên đề:** `CD-002`  
> **Chuyên mục:** Kinh nghiệm / Google Ads Thực Chiến  
> **Áp dụng cho:** Các chiến dịch chạy cho **Shopee Affiliate (Tiếp thị liên kết Shopee)**.  
> **Bản chất kỹ thuật:** Không can thiệp được website/app Shopee, nhưng **xuất được file báo cáo đơn hàng có mã click (GCLID) và tải ngược (Upload) vào mục Lượt chuyển đổi của Google Ads**.

---

## MỤC LỤC
- [1. Bản Chất Kỹ Thuật: Cơ Chế Bắn Ngược Dữ Liệu Shopee Về Google Ads](#1-bản-chất-kỹ-thuật-cơ-chế-bắn-ngược-dữ-liệu-shopee-về-google-ads)
- [2. Chiến Lược Đấu Thầu Theo 2 Giai Đoạn Nuôi Máy Học](#2-chiến-lược-đấu-thầu-theo-2-giai-đoạn-nuôi-máy-học)
- [3. Phân Biệt Các Cột Chuyển Đổi Khi Chạy Shopee OCI](#3-phân-biệt-các-cột-chuyển-đổi-khi-chạy-shopee-oci)
- [4. Bảng Cột Tiêu Chuẩn Cho Chiến Dịch Shopee Affiliate](#4-bảng-cột-tiêu-chuẩn-cho-chiến-dịch-shopee-affiliate)
- [5. Bộ 5 Cột Tùy Chỉnh (Custom Columns) Thực Chiến Cho Shopee](#5-bộ-5-cột-tùy-chỉnh-custom-columns-thực-chiến-cho-shopee)
- [6. Quy Trình Vận Hành & Tối Ưu Hàng Ngày](#6-quy-trình-vận-hành--tối-ưu-hàng-ngày)

---

## 1. Bản Chất Kỹ Thuật: Cơ Chế Bắn Ngược Dữ Liệu Shopee Về Google Ads

Khác với Traveloka, mô hình Shopee Affiliate cho phép bạn tận dụng được sức mạnh của AI Google Ads thông qua **Offline Conversion Import (OCI)**:

1. **Khách bấm vào quảng cáo:** Google Ads gán một mã định danh duy nhất vào URL gọi là **GCLID** (Google Click ID) và đẩy sang link affiliate Shopee qua tham số sub_id.
2. **Khách mua hàng trên Shopee:** Hệ thống Shopee ghi nhận đơn hàng thành công gắn liền với mã GCLID đó.
3. **Tải ngược dữ liệu (Upload):** Bạn xuất file báo cáo đơn từ Shopee Affiliate $\rightarrow$ Chuẩn hóa theo file mẫu của Google $\rightarrow$ Tải ngược lên mục *Công cụ & Cài đặt > Lượt chuyển đổi > Tệp tải lên (Uploads)*.
4. **Kết quả:** Google Ads "nhìn thấy" chính xác từ khóa nào, mẫu quảng cáo nào mang lại đơn hàng thật để tính CPA và phục vụ máy học.

---

## 2. Chiến Lược Đấu Thầu Theo 2 Giai Đoạn Nuôi Máy Học

Do dữ liệu chuyển đổi từ Shopee tải lên có độ trễ (thường trễ từ vài tiếng đến vài ngày do chu kỳ xuất đơn), chiến lược đấu thầu phải chia làm 2 giai đoạn:

| Giai đoạn | Điều kiện tài khoản | Chiến lược đấu thầu BẮT BUỘC | Mục tiêu & Lưu ý |
| :--- | :--- | :--- | :--- |
| **Giai đoạn 1: Khởi động & Nuôi data** | Dưới 20–30 chuyển đổi import/tháng | **Maximize Clicks (có đặt trần Max CPC)** hoặc **Manual CPC** | Thu thập lượt click chất lượng với giá rẻ nhất. Định kỳ tải file đơn Shopee lên để "dạy" thuật toán. |
| **Giai đoạn 2: Tự động hóa & Scale** | Đạt ổn định **từ 30 chuyển đổi import trở lên/tháng** | **Maximize Conversions** (Tối đa hóa lượt chuyển đổi) hoặc **Target CPA** | Lúc này máy học đã đủ dữ liệu hành vi. Google sẽ tự động tìm kiếm những người có khả năng mua hàng Shopee cao nhất. |

> ⚠️ **Cảnh báo xương máu:** Tuyệt đối không bật `Target CPA` ngay từ tuần đầu tiên khi tài khoản chưa kịp tải đủ 30 đơn hàng Shopee. Thuật toán thiếu dữ liệu sẽ bị đứng hình không cắn tiền hoặc phân phối lệch sang từ khóa rác.

---

## 3. Phân Biệt Các Cột Chuyển Đổi Khi Chạy Shopee OCI

Khi tải đơn Shopee lên, bạn bắt buộc phải hiểu rõ sự khác biệt giữa 2 cột này để không bị nhầm lẫn khi đối soát doanh thu:

| Tiêu chí | Lượt chuyển đổi (Mặc định - By Click Time) | Conversions (by conv. time) |
| :--- | :--- | :--- |
| **Cơ chế tính** | Gán đơn hàng về **ngày người dùng bấm vào link ads**. | Gán đơn hàng vào **ngày khách thanh toán trên Shopee**. |
| **Đặc điểm** | Số liệu các ngày trước đó sẽ tăng lên khi bạn upload file mới (hồi tố). | Số liệu cố định theo ngày khách mua. |
| **Mục đích** | **Dành cho tối ưu quảng cáo & máy học:** Biết chính xác từ khóa của ngày nào tạo ra đơn hàng. | **Dành cho đối soát kế toán:** Khớp số lượng đơn tải lên với doanh thu trên báo cáo Shopee Affiliate. |

---

## 4. Bảng Cột Tiêu Chuẩn Cho Chiến Dịch Shopee Affiliate

Đặt tên Preset: **`[Shopee-OCI] Quản Trị Đơn Hàng & CPA`** gồm 12 cột cốt lõi:

| STT | Tên cột hiển thị | Vai trò thực chiến |
| :---: | :--- | :--- |
| **1** | **Chiến dịch / Nhóm quảng cáo** | Phân cấp theo ngành hàng Shopee (Gia dụng, Thời trang, Điện tử...). |
| **2** | **Trạng thái** | Bật / Tắt. |
| **3** | **Lượt chuyển đổi (Conversions)** | Số lượng đơn hàng Shopee được tải ngược lên thành công. |
| **4** | **Chi phí / lượt chuyển đổi (Cost / conv.)** | **Chỉ số sống còn:** CPA thực tế cho mỗi đơn hàng Shopee. |
| **5** | **Tỷ lệ chuyển đổi (Conv. rate)** | Đo lường tỷ lệ ra đơn của sản phẩm. |
| **6** | **Giá trị chuyển đổi / chi phí (ROAS)** | Tỷ suất lợi nhuận (nếu file import có cột giá trị đơn hàng hoặc hoa hồng). |
| **7** | **Conversions (by conv. time)** | Số đơn đối soát theo ngày mua hàng của Shopee. |
| **8** | **Chi phí (Cost)** | Tổng tiền quảng cáo đã tiêu. |
| **9** | **Lượt nhấp (Clicks)** | Lượt click vào link. |
| **10** | **CPC trung bình (Avg. CPC)** | Giá tiền bình quân mỗi lượt nhấp. |
| **11** | **Tỷ lệ hiển thị bị mất do ngân sách** | Nếu CPA Shopee đang rẻ mà chỉ số này $> 30\% \rightarrow$ Bơm thêm tiền ngay. |
| **12** | **Tỷ lệ hiển thị bị mất do thứ hạng** | Cải thiện điểm chất lượng hoặc tăng giá thầu. |

---

## 5. Bộ 5 Cột Tùy Chỉnh (Custom Columns) Thực Chiến Cho Shopee

Vào *Cột > Sửa đổi cột > [+ Cột tùy chỉnh]* để tạo 5 công thức sau:

1. **CPA Đơn Shopee Thực:**
   - Công thức: `Chi phí / Lượt chuyển đổi` (Ở bảng phân đoạn bên phải, lọc đúng hành động chuyển đổi Shopee đã tạo).
   - Định dạng: `Tiền tệ (đ)`.
2. **CVR Mobile (%):**
   - Công thức: `Lượt chuyển đổi (Lọc Device: Mobile) / Lượt nhấp (Lọc Device: Mobile)`.
   - Định dạng: `Phần trăm (%)`.
   - *Ý nghĩa:* 90% khách mua Shopee qua điện thoại/app, nếu CVR Mobile thấp bất thường chứng tỏ link chuyển tiếp bị lỗi app.
3. **Chi Phí / Ngày:**
   - Công thức: `Chi phí / report_days_count()`.
   - Định dạng: `Tiền tệ (đ)`.
4. **Tổng Mất Hiển Thị (%):**
   - Công thức: `Search lost IS (budget) + Search lost IS (rank)`.
   - Định dạng: `Phần trăm (%)`.
5. **Đèn Báo Lỗ CPA:**
   - Công thức: `if(Chi phí / Lượt chuyển đổi > [Mức_Hoa_Hồng_Trung_Bình], "CẢNH BÁO LỖ", "CÓ LÃI")`.
   - Định dạng: `Văn bản (Text)`.
   - *Ý nghĩa:* Báo ngay nhóm quảng cáo nào đang có tiền quảng cáo cao hơn tiền hoa hồng Shopee nhận được.

---

## 6. Quy Trình Vận Hành & Tối Ưu Hàng Ngày

```mermaid
flowchart TD
    A[Xuất Báo Cáo Đơn Shopee Affiliate] --> B[Upload File OCI Lên Google Ads]
    B --> C[Chờ 2-4 Giờ Google Ads Cập Nhật Dữ Liệu]
    C --> D[Mở Bảng Báo Cáo Preset Shopee-OCI]
    D --> E{Kiểm tra Cột 'Đèn Báo Lỗ CPA'}
    E -- "CẢNH BÁO LỖ" --> F[Hạ giá thầu từ khóa / Phủ định từ khóa không ra đơn]
    E -- "CÓ LÃI" --> G{Kiểm tra 'Mất do ngân sách'?}
    G -- "Mất do ngân sách > 30%" --> H[Tăng 20% ngân sách ngày để gia tăng đơn hàng]
    G -- "Mất do ngân sách < 10%" --> I[Chiến dịch đã khai thác hết dung lượng, giữ nguyên]
```

1. **Định kỳ tải file:** Tối thiểu 2-3 ngày/lần (hoặc hàng ngày nếu ngân sách lớn) phải tải file OCI lên để thuật toán máy học liên tục cập nhật dữ liệu mới nhất.
2. **Xử lý nhóm có CPA rẻ:** Khi một nhóm sản phẩm Shopee có CPA thấp hơn hoa hồng và mất do ngân sách cao $\rightarrow$ Tự tin tăng ngân sách để ăn trọn thị trường.
3. **Xử lý nhóm bị lỗ:** Kiểm tra ngay cụm từ tìm kiếm, loại bỏ các từ khóa sai lệch ngành hàng hoặc hạ Max CPC xuống mức an toàn.
