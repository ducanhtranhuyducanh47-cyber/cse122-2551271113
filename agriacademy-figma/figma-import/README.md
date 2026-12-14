# AgriAcademy v2 — bộ import Figma

Thư mục này để đưa bản thiết kế Kombai sang Figma **mà không cần trả phí**. Có 2 cách, chọn cách phù hợp:

## Cách A — Lấy layer editable từ Kombai (khuyến nghị)

1. Mở Kombai desktop, vào thread **"Thiết kế lại hệ thống AgriAcademy"**.
2. Ở ô chat, gõ `@` → **Figma** → **Connect Figma** → đăng nhập/cấp quyền bằng tài khoản Figma của bạn (miễn phí).
3. Mở canvas, chọn frame cần lấy → **Copy to Figma**.
4. Trong Figma, tạo file mới rồi `Ctrl+V`. Layer sẽ vào dưới dạng frame/text/shape, sửa được.

> Bước 2 cần bạn tự bấm và đăng nhập một lần. Không có cách nào tự động thay bạn.

## Cách B — Import ảnh frame (nhanh, không cần kết nối)

1. Tạo file Figma mới (gói Free là đủ).
2. Kéo toàn bộ ảnh trong `frames/` vào canvas một lần.
3. Chọn tất cả → chuột phải → **Add auto layout** hoặc đặt thủ công; ảnh đã đúng kích thước 1:1 nên không cần scale:
   - Desktop: 1440 × 1000
   - Mobile: 390 × 844
4. Ảnh là raster — dùng để review/prototype, không sửa được từng layer. Muốn sửa thì dùng Cách A hoặc mở file HTML tương ứng trong `../kombai-v2/live/`.

## Nội dung

| Tệp | Nội dung |
|---|---|
| `frames/00-cover-design-system.png` | Cover + design system (1440 × 900) |
| `frames/01…04.png` | 4 màn desktop sinh viên |
| `frames/05.png` | Bộ trạng thái thành phần |
| `frames/06…07.png` | 2 màn mobile (lịch tuần, chi tiết giai đoạn) |
| `frames/08…09.png` | 2 màn giảng viên (tổng quan lớp, duyệt & chấm) |
| `frames/10.png` | Quản trị nội dung & người dùng |
| `frames/11…12.png` | 2 màn khách (trang công khai, thư viện cây trồng) |
| `tokens.json` | Design token W3C: màu, font, radius, spacing, layout |
| `screen-inventory.md` | Danh sách frame, kích thước, trạng thái, luồng chính |

## Design token

`tokens.json` theo format W3C Design Tokens, import được bằng plugin Figma miễn phí như **Tokens Studio** (bản free) hoặc **Variables Import**. Nếu không dùng plugin, tạo Variables thủ công theo bảng màu trong file.

## Lưu ý

- Bản v2 phủ đủ **4 vai trò**: Khách (2), Sinh viên (4), Giảng viên (2), Quản trị (1), cộng **bộ trạng thái** (1) và **mobile** (2) — tổng 12 frame + cover.
- Không nộp link vào LMS. Đây là bài tập lớn BTL-31, phần Figma chỉ để review.
