# 📌 [SL-003]: Lệch Mốc Ô Bắt Đầu Do Mất Cache LocalStorage (Start Cells Desynchronization)

- **Chủ đề:** Kỹ thuật
- **Ngày ghi:** 2026-11-26
- **Môi trường & Phiên bản:** Vanilla JS, Google Sheets Web App, Web Storage API (LocalStorage)
- **Mức độ ảnh hưởng:** High
- **Tags:** #bug #localstorage #cache-desync #form-autofill #google-sheets

---

### 1. Hiện Tượng & Triệu Chứng (Symptom & Feedback Loop)

Khi sử dụng module **Nạp Báo Cáo Sàn Affiliate** (`nap-bao-cao-affiliate`), các ô bắt đầu ghi dữ liệu lên Google Sheets bất ngờ bị thay đổi lùi về mốc cũ:
- Sàn Massoffer (`Raw_MO`): Bị kéo lùi về `A5571` thay vì mốc đang chạy thực tế `A6531`.
- Sàn Ecomobi (`Raw_EC`): Bị kéo lùi về `A1399` thay vì `A1829`.
- Sàn Adpia (`Raw_AP`): Bị kéo lùi về `A549` thay vì `A720`.

```text
[Log sự cố]
Bắt đầu đẩy dữ liệu lên Google Sheet [Raw_MO] tại ô [A5571]... 
=> Dẫn tới nguy cơ ghi đè (overwrite) lên toàn bộ dữ liệu đơn hàng đã nạp trước đó từ dòng 5571 đến 6530.
```

- **Kịch bản tái hiện tối thiểu (Minimal Reproducible Scenario):**
1. Người dùng mở web và cập nhật ô cấu hình lên mốc mới (lưu vào `localStorage`).
2. Trình duyệt thực hiện dọn dẹp Cache / Cookies, hoặc mở trang web ở cửa sổ ẩn danh (Incognito), hoặc người dùng vô tình bấm nút *"Khôi phục mặc định"*.
3. Tải lại trang (F5) $\rightarrow$ Giao diện tự động nhảy về các con số hardcode mặc định cũ trong mã nguồn.

---

### 2. Nguyên Nhân Gốc Rễ (Root Cause)

Sự cố xuất phát từ việc **bất đồng bộ giữa trạng thái lưu trữ trên trình duyệt (Client Storage) và giá trị mặc định trong mã nguồn (Hardcoded Fallback)**:

1. **Lệ thuộc đơn thuần vào `localStorage`:**
   Mốc dữ liệu mới (`A6531`, `A1829`, `A720`) chỉ được lưu trong `localStorage` với key `AFF_ADS_TOOL_CONFIG_V2`. File mã nguồn (`affDefaultConfig` trong JS và thuộc tính `value` trong file HTML) vẫn giữ nguyên giá trị từ ngày đầu tạo dự án (`A5571`, `A1399`, `A549`).
2. **Cơ chế Fallback không an toàn:**
   Khi `localStorage` bị xóa hoặc người dùng bấm reset, hàm `getAffConfig()` không tìm thấy dữ liệu và tự động trả về bộ `affDefaultConfig` cũ mà không có cảnh báo.
3. **Cơ chế Auto-save nhạy cảm trên sự kiện `input`:**
   Việc lắng nghe trực tiếp sự kiện `input` trên toàn bộ trường cấu hình khiến trình duyệt khi kích hoạt tính năng **Form Autofill** hoặc khi người dùng vô tình chạm vào ô có thể tự động ghi đè giá trị rác hoặc giá trị rỗng (`|| "A1"`) vào storage.

---

### 3. Giải Pháp & Khắc Phục (Resolution & Code Diff)

#### A. Cách sửa trực tiếp (The Fix)
- **Bước 1:** Cập nhật đồng bộ các mốc bắt đầu mới nhất trực tiếp vào `affDefaultConfig` trong file JS và thuộc tính `value` trong file HTML.
- **Bước 2:** Nâng cấp Version Key của LocalStorage (`V2` $\rightarrow$ `V3`) để ép trình duyệt xóa bỏ cache cũ và nhận ngay bộ mốc chuẩn mới.

```diff
- const AFF_CONFIG_KEY = "AFF_ADS_TOOL_CONFIG_V2";
+ const AFF_CONFIG_KEY = "AFF_ADS_TOOL_CONFIG_V3";

  const affDefaultConfig = {
    startCells: {
-     Raw_MO: "A5571",
-     Raw_EC: "A1399",
-     Raw_AP: "A549",
+     Raw_MO: "A6531",
+     Raw_EC: "A1829",
+     Raw_AP: "A720",
      Raw_gg: "A532",
      Raw_gg_detail: "A3947"
    }
  };
```

#### B. Kiểm chứng sau khi sửa (Verification)
- Mở cửa sổ ẩn danh (hoàn toàn không có LocalStorage cũ) và truy cập web: Các ô bắt đầu hiển thị chính xác `A6531`, `A1829`, `A720`.
- Thử bấm nút *"Khôi phục mặc định"*: Dữ liệu khôi phục về đúng các mốc `A6531`, `A1829`, `A720` thay vì các mốc cũ ngày 09/11.

---

### 4. Checklist Phòng Ngừa & Bài Học Hồi Quy (Prevention & Regression)

- [ ] **Đồng bộ hóa 2 chiều:** Khi nâng mốc cấu hình nạp dữ liệu định kỳ, **bắt buộc cập nhật trực tiếp vào mã nguồn (`affDefaultConfig` và HTML)**, tuyệt đối không phụ thuộc vào `localStorage` của trình duyệt cá nhân.
- [ ] **Versioning Storage Key:** Mỗi khi cập nhật cấu hình mặc định quan trọng, phải nâng version key của storage (ví dụ: `V3` $\rightarrow$ `V4`) để đảm bảo mọi phiên làm việc đều nhận giá trị mới.
- [ ] **An toàn Form:** Luôn có giá trị fallback an toàn (mốc mới nhất), tránh gán cứng `|| "A1"` khi input rỗng để ngăn việc ghi đè lên dòng tiêu đề Google Sheets.
- ⚠️ **Cạm bẫy:** Tuyệt đối không xem `localStorage` là cơ sở dữ liệu vĩnh viễn (Single Source of Truth). Nó chỉ là bộ nhớ đệm tạm thời cho một phiên duyệt web cụ thể.
