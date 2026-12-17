# VoiceLab

Bản frontend **HTML/CSS/JS thuần** lấy cảm hứng từ dhigh.net (DreamHigh Voice) — học và dựng
từng bước trên localhost, không backend, dữ liệu giả lập.

## Chạy local

Yêu cầu: Node.js 18+ (không cần `npm install`).

```bash
npm run dev
```

Mở http://localhost:5180 — cổng riêng của dự án, tránh trùng dự án khác.

Đổi cổng nếu cần: `PORT=5181 npm run dev` (PowerShell: `$env:PORT=5181; npm run dev`).
Dừng server: `Ctrl + C`.

## Cấu trúc

```
index.html              Token Lab (Phase 1); Phase 2 sẽ thành Landing, Token Lab sang tokens.html
server.mjs              server tĩnh Node thuần, cổng 5180, hỗ trợ URL sạch (/app/studio → .html)
docs/phase-0.md         quyết định kỹ thuật, sitemap MVP, wireframe brief, checklist
src/styles/tokens.css   design tokens — nguồn sự thật duy nhất về màu/font/spacing
src/styles/base.css     reset + kiểu mặc định + tiện ích (.container, .visually-hidden)
src/styles/preview.css  CSS riêng trang Token Lab
src/scripts/main.js     đổi theme sáng/tối, lưu localStorage["voicelab:theme"]
```

Thư mục dự kiến cho các giai đoạn sau: `src/styles/pages/`, `src/scripts/`, `src/data/`,
`src/assets/{audio,img,fonts}/`.

## Quy tắc design tokens

1. **Primitive** (`--p-*`): bảng màu gốc, không đổi theo theme. Component không dùng trực tiếp.
2. **Semantic** (`--surface-*`, `--text-*`, `--border*`, `--accent*`, `--success`, `--gradient-page`,
   `--shadow-*`...): đổi giá trị giữa `:root` (sáng) và `[data-theme="dark"]` (tối).
   Component **chỉ** dùng nhóm này.
3. **Typography / spacing / radius / motion / z-index / control**: dùng chung hai theme.

Thêm token mới: khai báo primitive (nếu là màu mới) → thêm semantic cho cả light và dark →
dùng trong CSS. Không viết mã màu, `font-family` hay px lẻ trong CSS component.

Quy ước đặt tên: `--<nhóm>-<vai trò>[-<biến thể>]`, ví dụ `--surface-card`, `--accent-soft`,
`--shadow-md`, `--text-2xl`. Khóa `localStorage` luôn có tiền tố `voicelab:`.

## Trạng thái

- [x] Giai đoạn 0 — quyết định kỹ thuật, sitemap MVP, wireframe brief
- [x] Giai đoạn 1 (bước 1) — scaffold + design tokens + Token Lab
- [ ] Giai đoạn 1 (bước 2) — wireframe 3 màn P0, chốt điều chỉnh token
- [ ] Giai đoạn 2 — Landing
- [ ] Giai đoạn 3 — trang nội dung + đăng nhập/đăng ký
- [ ] Giai đoạn 4 — app shell + tổng quan
- [ ] Giai đoạn 5 — Studio, thư viện giọng, thư viện âm thanh
- [ ] Giai đoạn 6 — màn nâng cao, QA, đóng gói
