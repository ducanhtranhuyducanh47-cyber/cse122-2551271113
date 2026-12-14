# Screen inventory — AgriAcademy v2 (Kombai)

BTL-31 · Hệ thống hỗ trợ giảng dạy và học tập môn Nông nghiệp · CSE122
Kích thước chuẩn: desktop 1440 × 1000, mobile 390 × 844.

## Cover

| # | Frame | Nội dung |
|---|---|---|
| 00 | Cover & Design system | Bảng màu, typography, component, phạm vi 13 frame (1440 × 900) |

## Desktop — Sinh viên

| # | Frame | Mục đích | Thành phần chính |
|---|---|---|---|
| 01 | Tổng quan vụ | Trả lời "hôm nay làm gì" | Thẻ vụ + dải giai đoạn có ngày, việc hôm nay, điều kiện ruộng, học phần, nhật ký gần đây |
| 02 | Lịch mùa vụ | Xem 12 tháng theo cây trồng | Timeline cây × tháng, panel giai đoạn đang diễn ra, việc theo giai đoạn, ghi chú giảng viên |
| 03 | Nhật ký canh tác | Ghi và duyệt bằng chứng | Timeline bản ghi + form thêm nhật ký cố định, số đo theo hoạt động, liên kết bài tập |
| 04 | Chẩn đoán sâu bệnh | Mô tả triệu chứng → kết quả | Form 3 bước, kết quả độ khớp, triệu chứng khớp, biện pháp, chẩn đoán khác |
| 05 | Trạng thái thành phần | Bộ trạng thái dùng chung | Đang tải, chưa có nhật ký, tải ảnh lỗi, chờ giảng viên duyệt, quá hạn nộp, không có kết nối |

## Desktop — Giảng viên, Quản trị, Khách

| # | Frame | Mục đích | Thành phần chính |
|---|---|---|---|
| 08 | Giảng viên · Tổng quan lớp | Biết việc nào cần xử lý hôm nay | Thẻ vụ + tiến độ giai đoạn, hàng đợi cần xử lý, nhật ký chờ duyệt, sinh viên cần hỗ trợ |
| 09 | Giảng viên · Duyệt & chấm | Duyệt theo bằng chứng, chấm theo rubric | Hàng đợi nhật ký/bài nộp, hồ sơ + ảnh + số đo, rubric 4 tiêu chí, nhận xét mẫu |
| 10 | Quản trị · Nội dung & người dùng | Duyệt đề tài, nội dung, tài khoản | Bảng đề tài BTL-31, nội dung thư viện, tài khoản theo vai trò, nhật ký thay đổi |
| 11 | Khách · Trang công khai | Giới thiệu môn học trước khi đăng nhập | Hero, 4 cách truyền đạt kiến thức, vụ mùa mẫu, thẻ cây trồng, CTA đăng nhập |
| 12 | Khách · Thư viện cây trồng | Tra cứu cây/sâu bệnh công khai | Lưới 6 cây trồng, bộ lọc, panel chi tiết cây + lịch mùa vụ mini + sâu bệnh thường gặp |

## Mobile

| # | Frame | Mục đích | Thành phần chính |
|---|---|---|---|
| 06 | Lịch mùa vụ (tuần) | Xem việc trong tuần ngoài đồng | Chọn ngày 7 ngày, việc hôm nay, giai đoạn hiện tại, điều kiện ruộng, tab bar |
| 07 | Chi tiết giai đoạn | Đánh dấu hoàn thành tại ruộng | Tiến độ giai đoạn, kỹ thuật, việc trong giai đoạn, ảnh minh chứng, nút đánh dấu hoàn thành |

## Luồng chính

1. **Sinh viên theo vụ:** Tổng quan → Lịch mùa vụ → Giai đoạn → thêm nhật ký → nộp bài tập.
2. **Sinh viên xử lý sâu bệnh:** Tổng quan → Chẩn đoán → lưu vào nhật ký → gửi giảng viên.
3. **Mobile tại ruộng:** Lịch tuần → Chi tiết giai đoạn → chụp ảnh → đánh dấu hoàn thành.
4. **Giảng viên duyệt:** Tổng quan lớp → Duyệt & chấm → chọn nhật ký → chấm rubric → duyệt hoặc yêu cầu bổ sung.
5. **Quản trị duyệt nội dung:** Nội dung & người dùng → kiểm tra mục đang chọn → duyệt/trả lại → ghi nhật ký thay đổi.
6. **Khách tra cứu:** Trang công khai → Thư viện cây trồng → xem chi tiết → đăng nhập để lưu nhật ký.

## Trạng thái đã phủ

- Đang tải (skeleton theo bố cục thật, không spinner toàn trang).
- Rỗng (chưa có nhật ký, có CTA đầu tiên).
- Lỗi cục bộ (ảnh quá 5 MB, giữ nguyên phần đã nhập).
- Chờ duyệt / đã duyệt (khác nhau bằng bề mặt và nhãn, không chỉ bằng màu).
- Quá hạn nộp (nêu rõ hệ quả, vẫn cho nộp muộn).
- Mất kết nối (lưu nháp trên máy, thử lại).
