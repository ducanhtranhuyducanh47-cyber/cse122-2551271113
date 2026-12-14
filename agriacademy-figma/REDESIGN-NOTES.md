# AgriAcademy — ghi chú thiết kế lại v2

BTL-31 · Hệ thống hỗ trợ giảng dạy và học tập môn Nông nghiệp · CSE122
Bản v2 dựng bằng **Kombai desktop (Claude Opus 5.5)**, dựa trên bản v1 trong `screens/`.
**Không nộp LMS** — chỉ dùng để review.

## Mở bản v2

- Board tổng: `board-v2.html` (mở trực tiếp bằng trình duyệt).
- Từng màn: `kombai-v2/live/*.html` — self-contained, font Be Vietnam Pro, icon Tabler và ảnh đều nằm trong `assets/`, mở được khi offline.
- Bản v1 vẫn còn: `board-v1.html` (nút **Bản v1 ↗** ở góc phải board v2).

## Vì sao đẹp hơn

| Khía cạnh | v1 | v2 |
|---|---|---|
| Điểm vào | 4 thẻ KPI + nhiều khối ngang nhau | Một việc cần làm tiếp theo, một hồ sơ đang chọn |
| Tiến độ | Thanh % trang trí | Dải giai đoạn có ngày thật, mốc hiện tại, số ngày còn lại |
| Bằng chứng | Ảnh nằm rời trong thẻ | Ảnh, số đo, ghi chú, trạng thái duyệt nằm cùng bản ghi |
| Trạng thái | Pill màu | Khác nhau bằng bề mặt, viền, nhãn; bộ trạng thái tách riêng |
| Mobile | Thu nhỏ desktop | Lịch tuần + màn chi tiết giai đoạn, chạm 48px |
| Vai trò | 2 màn/vai trò, nội dung mỏng | Đủ 4 vai trò, mỗi màn có quyết định rõ ràng |

## Vì sao tiện hơn

- **Sinh viên:** mở Tổng quan là thấy việc hôm nay, hạn nộp và giai đoạn đang chạy; ghi nhật ký ngay trong ngữ cảnh vụ.
- **Giảng viên:** hàng đợi duyệt gắn thẳng bằng chứng; chấm theo rubric 4 tiêu chí, nhận xét mẫu một chạm.
- **Quản trị:** duyệt đề tài, nội dung thư viện và tài khoản trong một màn, có panel kiểm tra và nhật ký thay đổi.
- **Khách:** xem môn học, vụ mùa mẫu và thư viện trước khi đăng nhập; CTA rõ ràng.

## Vì sao gần người dùng hơn

- Nội dung nông nghiệp thật: lúa Đông Xuân, cà chua Thu Đông, ngô Xuân Hè; Đồng bằng sông Hồng; tháng 3/2026.
- Ngôn ngữ của người làm ruộng: "Đẻ nhánh", "Làm đòng", "Trỗ - chín", "Sâu cuốn lá nhỏ", "mức nước 3 cm".
- Trạng thái đời thường: thiếu ảnh, quá hạn 2 ngày, mất kết nối ngoài ruộng, ảnh quá 5 MB.
- Không dùng thuật ngữ LMS trừu tượng; mỗi nút nói rõ việc sẽ xảy ra.

## Bộ frame v2 (13)

| # | Frame | Kích thước |
|---|---|---|
| 00 | Cover & Design system | 1440 × 900 |
| 01 | Tổng quan vụ | 1440 × 1000 |
| 02 | Lịch mùa vụ · timeline 2026 | 1440 × 1000 |
| 03 | Nhật ký canh tác | 1440 × 1000 |
| 04 | Chẩn đoán sâu bệnh | 1440 × 1000 |
| 05 | Trạng thái thành phần | 1440 × 1000 |
| 06 | Mobile · lịch tuần | 390 × 844 |
| 07 | Mobile · chi tiết giai đoạn | 390 × 844 |
| 08 | Giảng viên · tổng quan lớp | 1440 × 1000 |
| 09 | Giảng viên · duyệt & chấm | 1440 × 1000 |
| 10 | Quản trị · nội dung & người dùng | 1440 × 1000 |
| 11 | Khách · trang công khai | 1440 × 1000 |
| 12 | Khách · thư viện cây trồng | 1440 × 1000 |

## Liên kết Figma

1. Trong Kombai, gõ `@` → **Figma** → **Connect Figma** → đăng nhập (một lần, do bạn thao tác).
2. Chọn frame → **Copy to Figma** → dán vào file Figma.
3. Hoặc import ảnh trong `figma-import/frames/`; token ở `figma-import/tokens.json`.

Chi tiết: `figma-import/README.md`.

## Cấu trúc thư mục

```
agriacademy-figma/
├─ board-v2.html              ← board bản v2
├─ board-v2.css / .js
├─ index.html                 ← chuyển tiếp sang board v2
├─ board-v1.html              ← board bản v1
├─ screen.css / shell.js      ← design system v1
├─ screens/                   ← 12 màn v1
├─ kombai-v2/
│  ├─ live/                   ← 13 màn v2 self-contained (+ cover)
│  ├─ verify/                 ← ảnh chụp 1:1 từng màn
│  ├─ nodes/                  ← HTML gốc Kombai
│  ├─ screenshots/            ← ảnh Kombai xuất
│  └─ raw/                    ← JSON canvas gốc
├─ kombai-refs/               ← 5 ảnh baseline gửi Kombai
└─ figma-import/              ← ảnh + token + hướng dẫn Figma
```

## Chi phí

- Kombai: dùng **94,17 / 200 credits** cho cả hai lượt (7 màn + 5 màn), còn **~105,8**.
- Không mua gói, không add-on, không tài khoản trả phí.
