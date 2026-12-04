// Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)
// Trạng thái công việc được lưu trong mảng JavaScript; giao diện luôn
// được kết xuất lại từ mảng sau mỗi thao tác thêm / xóa / đánh dấu.

const congViec = [
  { ten: 'Ôn tập bài học CSE122', xong: false },
  { ten: 'Làm bài tập chương 2', xong: false },
  { ten: 'Chuẩn bị bài nộp thực hành', xong: true }
];

const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');
const thanhNhap = document.querySelector('.thanh-nhap');
const oNhap = document.getElementById('o-nhap');

function capNhatChanTrang() {
  const chuaXong = congViec.filter(function (viec) {
    return !viec.xong;
  }).length;
  chanTrang.textContent = 'Còn ' + chuaXong + ' việc chưa hoàn thành';
}

function ketXuatDanhSach() {
  danhSach.innerHTML = '';

  congViec.forEach(function (viec, chiSo) {
    const dong = document.createElement('li');
    if (viec.xong) {
      dong.classList.add('done');
    }

    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';

    // Bấm vào dòng công việc hoặc ô vuông: bật/tắt trạng thái hoàn thành
    dong.addEventListener('click', function () {
      viec.xong = !viec.xong;
      ketXuatDanhSach();
    });

    // Bấm nút Xoá: xóa công việc khỏi mảng, không cho nổi sự kiện lên dòng
    nutXoa.addEventListener('click', function (event) {
      event.stopPropagation();
      congViec.splice(chiSo, 1);
      ketXuatDanhSach();
    });

    dong.appendChild(oKiem);
    dong.appendChild(tenViec);
    dong.appendChild(nutXoa);
    danhSach.appendChild(dong);
  });

  capNhatChanTrang();
}

// Dùng <form> nên cả phím Enter và nút Thêm đều kích hoạt sự kiện submit
thanhNhap.addEventListener('submit', function (event) {
  event.preventDefault();

  const tenMoi = oNhap.value.trim();
  if (!tenMoi) {
    oNhap.focus();
    return;
  }

  congViec.push({ ten: tenMoi, xong: false });
  oNhap.value = '';
  oNhap.focus();
  ketXuatDanhSach();
});

ketXuatDanhSach();