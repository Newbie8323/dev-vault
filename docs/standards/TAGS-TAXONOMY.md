# QUY CHUẨN ĐỒNG BỘ TAGS & TAXONOMY (TAGS-TAXONOMY.md)

Tài liệu này là **từ điển tra cứu bắt buộc (Single Source of Truth)** về hệ thống phân loại Tags cho toàn bộ dự án **DevVault**. Mỗi khi tạo mới hoặc cập nhật bài viết, AI và người dùng bắt buộc đối soát tài liệu này để gắn thẻ `#` đồng bộ, chuẩn xác, không tạo tag rác hoặc biến thể tự do.

---

## 1. Nguyên Tắc Thiết Kế Tag (Tagging Rules)

1. **Định dạng chuẩn:**
   - Luôn viết thường (lowercase).
   - Dùng dấu gạch nối (`-`) thay cho khoảng trắng hoặc dấu gạch dưới (`kebab-case`).
   - Tuyệt đối không để dấu tiếng Việt, không viết hoa, không ký tự đặc biệt.
   - *Ví dụ chuẩn:* `google-ads`, `machine-learning`, `local-storage`.
   - *Ví dụ sai:* `#GoogleAds`, `#google_ads`, `#quảng-cáo-google`.

2. **Cách khai báo trong metadata bài viết:**
   - Trong phần đầu mỗi bài viết markdown, khai báo trường `Tags:` theo cú pháp:
   ```markdown
   > **Tags:** google-ads, negative-keywords, search-terms
   ```
   - *Lưu ý:* Phân tách bằng dấu phẩy `,`. Có thể viết có tiền tố `#` hoặc không (parser `build-data.js` sẽ tự chuẩn hóa loại bỏ `#`).

3. **Số lượng tags tối ưu cho mỗi bài:**
   - Tối thiểu: **2 tags** | Tối đa: **5 tags**.
   - **Công thức gắn tag chuẩn (3 lớp):**
     1. **Tag phân cấp / nhóm chủ đề chính (Scope Tag):** `google-ads`, `ai`, `web-dev`, `affiliate`...
     2. **Tag kỹ thuật / phương pháp / công nghệ (Tech / Concept Tag):** `llm`, `oci`, `katex`, `n-gram`, `localstorage`...
     3. **Tag mục đích / loại hình (Action / Type Tag):** `optimization`, `bug-fix`, `sop`, `decision-matrix`...

4. **Nguyên tắc chống rác & chống trùng lặp:**
   - **Không tạo tag đồng nghĩa:** Đã có `ai-agent` thì không tạo thêm `agent`, `autonomous-agent`.
   - **Không tag tên mã bài:** Không gắn `sl-001`, `kn-002` vào tag (mã bài đã có trường `id` quản lý).
   - **Không tag tên thư mục hiển nhiên:** Không gắn tag `hoc-hoi`, `kinh-nghiem`, `sua-loi` vì hệ thống đã tự động gán qua `category`.

---

## 2. Bảng Tra Cứu Tags Chuẩn Theo Lĩnh Vực (Approved Vocabulary)

### A. Nhóm Google Ads & Digital Marketing
| Tag chuẩn | Ý nghĩa & Phạm vi áp dụng | Từ khóa tương đương (KHÔNG ĐƯỢC TẠO) |
| :--- | :--- | :--- |
| `google-ads` | Nền tảng quảng cáo Google Ads | `#gg-ads`, `#adwords`, `#google` |
| `search-terms` | Cụm từ tìm kiếm thực tế của người dùng | `#cum-tu-tim-kiem`, `#queries` |
| `negative-keywords` | Từ khóa phủ định trong chiến dịch | `#tu-khoa-phu-dinh`, `#phu-dinh` |
| `n-gram` | Phương pháp phân tích cụm N-Gram từ khóa | `#ngram`, `#phan-tich-ngram` |
| `metrics` | Các chỉ số đo lường hiệu quả quảng cáo | `#chi-so`, `#kpi`, `#analytics` |
| `ctr` | Chỉ số tỷ lệ nhấp chuột (Click-Through Rate) | `#click-rate` |
| `cpc` | Chi phí mỗi lượt nhấp (Cost Per Click) | `#cost-per-click` |
| `cpa` | Chi phí mỗi chuyển đổi (Cost Per Action) | `#cost-per-acquisition` |
| `roas` | Lợi tức trên chi phí quảng cáo | `#roi`, `#return-on-ad-spend` |
| `impression-share` | Tỷ lệ hiển thị quảng cáo | `#ti-le-hien-thi`, `#lost-is` |
| `optimization` | Hoạt động tối ưu hóa chiến dịch / hệ thống | `#toi-uu`, `#optimize` |
| `decision-matrix` | Ma trận quy tắc ra quyết định xử lý số liệu | `#ma-tran-quyet-dinh` |
| `blackbox` | Kỹ thuật chạy Ads khi không can thiệp được web | `#hop-den`, `#no-access` |

### B. Nhóm Affiliate & Đối Soát Doanh Thu
| Tag chuẩn | Ý nghĩa & Phạm vi áp dụng | Từ khóa tương đương (KHÔNG ĐƯỢC TẠO) |
| :--- | :--- | :--- |
| `affiliate` | Tiếp thị liên kết nói chung | `#tiep-thi-lien-ket`, `#aff` |
| `shopee-affiliate` | Nền tảng tiếp thị Shopee | `#shopee`, `#shopee-kol` |
| `traveloka` | Nền tảng Traveloka Affiliate | `#tvlk` |
| `trip-com` | Nền tảng Trip.com Affiliate | `#tripcom` |
| `offline-conversions` | Chuyển đổi ngoại tuyến (OCI) | `#chuyen-doi-ngoai-tuyen` |
| `oci` | Kỹ thuật Offline Conversion Import | `#google-oci` |

### C. Nhóm Trí Tuệ Nhân Tạo (AI & LLMs)
| Tag chuẩn | Ý nghĩa & Phạm vi áp dụng | Từ khóa tương đương (KHÔNG ĐƯỢC TẠO) |
| :--- | :--- | :--- |
| `ai` | Khái niệm và công nghệ AI tổng thể | `#tri-tue-nhan-tao`, `#artificial-intelligence` |
| `llm` | Mô hình ngôn ngữ lớn (Large Language Model) | `#mo-hinh-ngon-ngu`, `#gemini`, `#gpt` |
| `chatbot` | Ứng dụng chat hội thoại trực tiếp | `#chat-bot`, `#tro-ly-ao` |
| `ai-agent` | Hệ tác tử AI tự chủ đa công cụ / đa bước | `#agent`, `#autonomous-agent` |
| `rag` | Kỹ thuật Retrieval-Augmented Generation | `#retrieval`, `#tra-cuu-tai-lieu` |
| `function-calling` | Kỹ thuật gọi hàm / API từ LLM | `#tool-calling`, `#tools` |
| `prompt-thuc-te` | Kỹ thuật viết câu lệnh prompt thực chiến | `#prompt-engineering`, `#prompting` |
| `kiem-soat-agent` | Giám sát, kiểm soát sai lệch AI (Anti-hallucination) | `#anti-hallucination`, `#supervision` |
| `sua-loi-ai` | Khắc phục sự cố khi AI trả lời sai / lạc đề | `#ai-debugging` |

### D. Nhóm Phát Triển Phần Mềm & Giao Diện (Engineering & UI)
| Tag chuẩn | Ý nghĩa & Phạm vi áp dụng | Từ khóa tương đương (KHÔNG ĐƯỢC TẠO) |
| :--- | :--- | :--- |
| `ui` | Giao diện người dùng (User Interface) | `#frontend`, `#ui-ux`, `#giao-dien` |
| `bug-fix` | Phân tích và khắc phục lỗi phần mềm | `#fix-bug`, `#sua-loi`, `#troubleshooting` |
| `flexbox` | Bố cục CSS Flexbox | `#css-flex` |
| `text-wrap` | Xử lý hiển thị tràn chữ / xuống hàng | `#word-break`, `#overflow` |
| `markdown-render` | Bộ hiển thị văn bản Markdown | `#markedjs`, `#render-md` |
| `katex` | Hiển thị công thức toán học LaTeX / KaTeX | `#latex`, `#math` |
| `regex` | Biểu thức chính quy Regular Expression | `#bieu-thuc-chinh-quy` |
| `parser` | Xử lý bóc tách cú pháp văn bản / dữ liệu | `#token-parser`, `#lexer` |
| `build-script` | Script tự động hóa build/quét dữ liệu Node.js | `#node-script`, `#automation` |
| `localstorage` | Bộ nhớ trình duyệt LocalStorage | `#web-storage`, `#browser-storage` |
| `cache-desync` | Lỗi mất đồng bộ dữ liệu đệm / cache | `#lech-cache`, `#stale-data` |
| `form-autofill` | Tính năng tự điền biểu mẫu | `#tu-dien-form` |
| `google-sheets` | Tích hợp và tự động hóa với bảng tính Google | `#gg-sheets`, `#spreadsheet` |
| `cors` | Cơ chế bảo mật Cross-Origin Resource Sharing | `#cross-origin` |

### E. Nhóm Quy Trình & Tiêu Chuẩn Thực Thi (Workflow & Standard)
| Tag chuẩn | Ý nghĩa & Phạm vi áp dụng | Từ khóa tương đương (KHÔNG ĐƯỢC TẠO) |
| :--- | :--- | :--- |
| `sop` | Quy trình thao tác chuẩn (Standard Operating Procedure) | `#quy-trinh`, `#checklist` |
| `post-mortem` | Báo cáo phân tích sự cố sau khi khắc phục | `#root-cause-analysis`, `#su-co` |

---

## 3. Quy Trình Kiểm Tra & Gắn Tag Khi Viết Bài Mới (Pre-publish Checklist)

Trước khi lưu file markdown bài viết mới hoặc cập nhật bài cũ:
1. **Kiểm tra từ điển:** Tra cứu bảng ở Mục 2, chọn 2-5 tags khớp nhất.
2. **Nếu gặp khái niệm mới chưa có trong danh mục:**
   - Đặt câu hỏi: *"Khái niệm này có phải là danh từ chuyên ngành cốt lõi, có khả năng lặp lại ở bài khác không?"*
   - Nếu có: Bổ sung ngay tag mới vào tài liệu `TAGS-TAXONOMY.md` theo đúng quy chuẩn `kebab-case`.
   - Nếu không: Dùng các tag tổng quát hơn sẵn có.
3. **Đồng bộ hệ thống:** Chạy `node build-data.js` để tự động kiểm tra cú pháp và build lại `data.js`.
