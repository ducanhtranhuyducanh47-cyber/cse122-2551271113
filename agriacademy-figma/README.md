# AgriAcademy — BTL-31 · Mockup v2

Thiết kế lại hệ thống hỗ trợ giảng dạy và học tập môn Nông nghiệp (CSE122).
Bản v2 dựng bằng Kombai (Claude Opus 5.5), phủ đủ 4 vai trò, desktop + mobile.

**[→ Mở board thiết kế](board-v2.html)**

[![Cover](figma-import/frames/00-cover-design-system.png)](board-v2.html)

## Có gì trong bản v2

| Nhóm | Frame |
|---|---|
| Cover + design system | 00 |
| Sinh viên | 01 Tổng quan vụ · 02 Lịch mùa vụ · 03 Nhật ký · 04 Chẩn đoán sâu bệnh |
| Trạng thái | 05 Tải · rỗng · lỗi · chờ duyệt · quá hạn · mất kết nối |
| Mobile | 06 Lịch tuần · 07 Chi tiết giai đoạn |
| Giảng viên | 08 Tổng quan lớp · 09 Duyệt nhật ký & chấm bài |
| Quản trị | 10 Nội dung & người dùng |
| Khách | 11 Trang công khai · 12 Thư viện cây trồng & sâu bệnh |

## Xem nhanh từng màn

- [01 — Tổng quan vụ](kombai-v2/live/01-dashboard.html)
- [02 — Lịch mùa vụ](kombai-v2/live/02-season-calendar.html)
- [03 — Nhật ký canh tác](kombai-v2/live/03-crop-journal.html)
- [04 — Chẩn đoán sâu bệnh](kombai-v2/live/04-pest-diagnose.html)
- [05 — Trạng thái thành phần](kombai-v2/live/05-states.html)
- [06 — Mobile lịch tuần](kombai-v2/live/06-mobile-week.html)
- [07 — Mobile chi tiết giai đoạn](kombai-v2/live/07-mobile-stage-detail.html)
- [08 — Giảng viên tổng quan lớp](kombai-v2/live/08-teacher-overview.html)
- [09 — Giảng viên duyệt & chấm](kombai-v2/live/09-teacher-review.html)
- [10 — Quản trị nội dung & người dùng](kombai-v2/live/10-admin-content.html)
- [11 — Khách trang công khai](kombai-v2/live/11-visitor-public.html)
- [12 — Khách thư viện cây trồng](kombai-v2/live/12-visitor-library.html)

Bản cũ (v1): [board-v1.html](board-v1.html).

## Figma

`figma-import/` có 13 ảnh frame đúng kích thước, `tokens.json` (màu/font/radius/spacing) và hướng dẫn import trong [README](figma-import/README.md).

## Ghi chú

- Đây là **mockup thử nghiệm** cho bài tập lớn BTL-31, không phải sản phẩm thương mại.
- Không nộp link vào LMS; mục Figma của LMS chỉ để review.
- Font Be Vietnam Pro, icon Tabler và ảnh đã đóng gói local — mở offline vẫn đúng.
- Chi tiết quyết định thiết kế: [REDESIGN-NOTES.md](REDESIGN-NOTES.md).
