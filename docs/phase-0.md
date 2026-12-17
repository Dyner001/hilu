# Giai đoạn 0 — Chuẩn bị & chốt phạm vi

Tài liệu này là "hợp đồng nội bộ" của dự án: chốt công nghệ, phạm vi MVP, và quy trình
vẽ wireframe trước khi code từng màn.

## 1. Quyết định kỹ thuật

| Hạng mục | Quyết định | Lý do |
|---|---|---|
| Ngôn ngữ | HTML5, CSS3 thuần, JavaScript ES Modules | Học nền tảng, không phụ thuộc framework/build tool |
| Server local | `server.mjs` (Node thuần, không cần `npm install`) | Chạy `npm run dev`, cổng **5180** tránh trùng dự án khác |
| Kiến trúc | Đa trang (multi-page): mỗi màn một file `.html` | Dễ hiểu luồng, mỗi trang tự chứa; dùng chung CSS/JS |
| Theme | `data-theme="light|dark"` trên `<html>`, lưu `localStorage["voicelab:theme"]` | Một bộ CSS, đổi theme không sửa component |
| State | `localStorage`, tiền tố `voicelab:` | Không cần backend; mỗi trang đọc lại state |
| Dữ liệu giả | `.json` trong `src/data/` + module giả lập API (Promise + `setTimeout`) | Tập xử lý loading/empty/error như app thật |
| Âm thanh | File mẫu trong `src/assets/audio/`; tùy chọn Web Speech API (`vi-VN`) | Không có TTS thật nhưng vẫn nghe được |
| Font | Google Fonts: Cormorant Garamond, Inter, Sora, IBM Plex Mono | Giống vai trò font của bản gốc, không copy asset |
| Tên dự án | **VoiceLab** (tên tạm, đổi được) | Tránh sao chép thương hiệu dhigh.net |

**Không làm:** backend, thanh toán thật, gửi email, OAuth Google thật, TTS thật, trang Admin.

## 2. Sitemap & phạm vi MVP

| Ưu tiên | Trang | File dự kiến | Ghi chú |
|---|---|---|---|
| P0 | Landing | `index.html` (sau khi xong Token Lab chuyển sang `tokens.html`) | Hero, slider use case, dải nhà cung cấp, demo nghe thử, tính năng, bảng giá, FAQ, CTA, footer |
| P0 | Đăng nhập / Đăng ký | `login.html`, `register.html` | Mock auth bằng `localStorage` |
| P0 | Studio | `app/studio.html` | Nhập văn bản, chọn giọng, tạo giả lập, nghe, tải |
| P0 | Thư viện giọng | `app/voices.html` | Tìm kiếm, lọc, nghe thử, yêu thích, "Sử dụng" |
| P0 | Thư viện âm thanh | `app/library.html` | Danh sách bản ghi, nghe, tải, xóa |
| P0 | Tổng quan | `app/index.html` | Lời chào, số dư credit, hoạt động gần đây |
| P1 | Trang chính sách (6 trang) | `terms.html`, `privacy-policy.html`, `payment-policy.html`, `delivery-policy.html`, `warranty-policy.html`, `refund-policy.html` | Dùng chung 1 template nội dung dài |
| P1 | Bảng giá, Giới thiệu, Hỗ trợ, Tài liệu API | `pricing.html`, `about.html`, `support.html`, `docs-api.html` | |
| P1 | Bảng giá trong app, Cài đặt | `app/pricing.html`, `app/settings.html` | |
| P2 | Giọng của tôi (clone), Kịch bản nhiều giọng, Tạo hàng loạt | `app/clones.html`, `app/scripts.html`, `app/batch.html` | Làm sau khi P0 ổn định |

Link nội bộ dùng đường dẫn gốc `/...` (ví dụ `/app/studio.html`). Server cũng tự hiểu
`/app/studio` nhờ fallback `.html`.

## 3. Cấu trúc thư mục dự kiến

```
/
├─ index.html                  # hiện tại: Token Lab; Phase 2: Landing
├─ tokens.html                 # Token Lab (sau khi Landing chiếm index.html)
├─ package.json  server.mjs   # server tĩnh cổng 5180
├─ docs/phase-0.md
└─ src/
   ├─ styles/
   │  ├─ tokens.css            # design tokens (1 nguồn sự thật duy nhất)
   │  ├─ base.css              # reset + kiểu mặc định + tiện ích
   │  ├─ preview.css           # CSS riêng trang Token Lab
   │  └─ pages/                # (Phase 2+) CSS riêng từng trang
   ├─ scripts/
   │  ├─ main.js               # dùng chung: theme
   │  ├─ auth.js               # (Phase 3) mock đăng nhập + route guard
   │  ├─ store.js              # (Phase 4) đọc/ghi localStorage
   │  └─ mock-api.js           # (Phase 5) giả lập API
   ├─ data/                    # (Phase 5) voices.json, plans.json...
   └─ assets/
      ├─ audio/                # file mp3 mẫu
      ├─ img/
      └─ fonts/                # (tùy chọn) font tự host
```

## 4. Wireframe brief — 3 màn ưu tiên

Vẽ trên giấy hoặc Figma (khung Desktop 1280px + Mobile 375px). Mỗi khối ghi rõ:
**mục đích — nội dung thật sẽ điền — hành vi khi bấm**. Ghi chú 3 quyết định thiết kế
(vì sao chọn bố cục/màu/font đó) để giải trình.

### 4.1 Landing (`index.html`)

| # | Khối | Thành phần bắt buộc | Trạng thái / Mobile |
|---|---|---|---|
| 1 | Header (sticky, kính mờ) | Logo trái · nav giữa (Tính năng, Giọng AI, Bảng giá, Tài liệu API) · phải (Đăng nhập, Đăng ký) | Mobile: logo + nút menu → drawer |
| 2 | Hero 2 cột | Trái: eyebrow, H1, đoạn mô tả, 2 CTA, 3 gạch lợi ích. Phải: khung video/slider 8 use case (tiêu đề, mô tả, mũi tên, chấm trang, nút play) | Mobile: 1 cột, khung slider xuống dưới |
| 3 | Dải nhà cung cấp | 4 logo chữ (ElevenLabs, MiniMax, CapCut, VieNeu) chạy ngang | Marquee dừng khi giảm chuyển động |
| 4 | Demo nghe thử | 3 thẻ giọng (tên, model, nút nghe, player) + textarea đếm ký tự (tối đa 5.000) + nút "Dùng văn bản mẫu" + CTA đăng nhập | Chưa đăng nhập: nghe mẫu được, tạo giọng bị chặn |
| 5 | Tính năng | 4 thẻ: Studio, Nhân bản giọng, Kịch bản & thư viện, API | Lưới 2 cột → 1 cột |
| 6 | Giọng đọc theo mục đích | 3 thẻ: Video & mạng xã hội, Sách nói & học liệu, Thương hiệu & sản phẩm | |
| 7 | Bảng giá | 4 gói (STARTER 59k/150k credit, BASIC 269k/1M, PRO 599k/3M, BUSINESS 999k/5M), 1 gói nổi bật, khối "Gói nào cũng có" | Mobile: cuộn ngang hoặc xếp dọc |
| 8 | FAQ | 5 câu hỏi dạng accordion | Mở 1 câu tại một thời điểm |
| 9 | CTA cuối | Tiêu đề + nút "Bắt đầu miễn phí" | |
| 10 | Footer | 4 cột: thương hiệu + liên hệ, Sản phẩm, Chính sách, Hỗ trợ + dòng bản quyền | Xếp dọc trên mobile |

### 4.2 Studio (`app/studio.html`)

- **App shell:** rail trái (logo, nhóm "Làm việc": Tổng quan, Tạo giọng, Thư viện giọng,
  Thư viện âm thanh; nhóm "Hệ thống": Bảng giá, Cài đặt, Đăng xuất) + header (số dư credit,
  nút đổi theme, tên người dùng). Mobile: rail thành drawer, có nút menu.
- **Cột trái — nhập liệu:** chọn giọng (nút mở nhanh danh sách) · textarea + đếm ký tự
  `0 / 5.000` · hàng tùy chọn (tốc độ, cao độ) · nút "Tạo giọng".
- **Cột phải — kết quả:** 4 trạng thái bắt buộc vẽ: rỗng (chưa tạo gì) · đang tạo
  (tiến trình) · xong (player + nút Tải WAV + nút Lưu) · lỗi (thông báo + thử lại).
- **Ghi chú:** văn bản rỗng thì nút Tạo bị vô hiệu; quá 5.000 ký tự thì báo lỗi tại chỗ.

### 4.3 Thư viện giọng (`app/voices.html`)

- **Đầu trang:** tiêu đề + mô tả ngắn + ô tìm kiếm.
- **Bộ lọc:** hàng chip phân loại (Tất cả, Kể chuyện, Quảng cáo, Đọc báo, Kinh dị...).
- **Lưới thẻ giọng:** avatar chữ cái · tên · model + giới tính · mô tả 1–2 dòng · nút nghe
  thử (chỉ 1 giọng phát tại một thời điểm) · nút yêu thích · nút "Sử dụng".
- **Trạng thái:** đang tải (skeleton 6 thẻ) · rỗng khi tìm không khớp (gợi ý xóa từ khóa) ·
  đang phát (thẻ sáng viền, nút đổi thành "Dừng").

## 5. Checklist trước khi code một màn mới

- [ ] Đã có wireframe desktop + mobile của màn đó.
- [ ] Đã ghi chú 3 quyết định thiết kế và lý do.
- [ ] Đã liệt kê đủ trạng thái: mặc định, loading, rỗng, lỗi, thành công.
- [ ] Đã xác định token nào dùng cho màu/nền/bo góc/khoảng cách.
- [ ] Biết rõ màn này đọc/ghi `localStorage` gì (khóa `voicelab:*`).

## 6. Checklist hoàn thành Giai đoạn 0

- [x] Chốt stack HTML/CSS/JS thuần, cổng 5180, tên tạm VoiceLab.
- [x] Chốt sitemap và phạm vi MVP (P0/P1/P2).
- [x] Scaffold dự án + server chạy được tại `http://localhost:5180`.
- [x] Design tokens đầu tiên + trang Token Lab kiểm tra sáng/tối.
- [ ] Bạn vẽ wireframe 3 màn P0 (Landing, Studio, Thư viện giọng).
- [ ] Chốt 2–3 thay đổi token theo sở thích cá nhân (màu nhấn, font tiêu đề, bo góc).
