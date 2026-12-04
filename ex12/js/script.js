// Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function loiChaoTheoGio(gio) {
  if (gio < 12) {
    return 'Chào buổi sáng!';
  }
  if (gio < 18) {
    return 'Chào buổi chiều!';
  }
  return 'Chào buổi tối!';
}

function inLich(ngay, thang, nam) {
  // monthIndex của new Date() bắt đầu từ 0 nên phải trừ 1
  const ngayThucTe = new Date(nam, thang - 1, ngay);
  document.getElementById('nam').textContent = String(nam);
  document.getElementById('thang').textContent = 'Tháng ' + thang;
  document.getElementById('ngay').textContent = String(ngay);
  document.getElementById('thu').textContent = dinhDangThu.format(ngayThucTe);
}

function capNhatLoiChao() {
  const gioHienTai = new Date().getHours();
  document.getElementById('loi-chao').textContent = loiChaoTheoGio(gioHienTai);
}

document.getElementById('form-lich').addEventListener('submit', function (event) {
  event.preventDefault();

  const ngay = Number(document.getElementById('o-ngay').value);
  const thang = Number(document.getElementById('o-thang').value);
  const nam = Number(document.getElementById('o-nam').value);

  if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam) ||
      thang < 1 || thang > 12 || ngay < 1 || ngay > 31 || nam < 1 || nam > 9999) {
    alert('Ngày, tháng, năm không hợp lệ. Vui lòng nhập lại!');
    return;
  }

  // Kiểm tra ngày có thật trong tháng (ví dụ 31/2 là không hợp lệ)
  const kiemTra = new Date(nam, thang - 1, ngay);
  if (kiemTra.getDate() !== ngay || kiemTra.getMonth() !== thang - 1 ||
      kiemTra.getFullYear() !== nam) {
    alert('Ngày, tháng, năm không hợp lệ. Vui lòng nhập lại!');
    return;
  }

  inLich(ngay, thang, nam);
});

// Khởi tạo với ngày hôm nay của máy tính
const homNay = new Date();
document.getElementById('o-ngay').value = homNay.getDate();
document.getElementById('o-thang').value = homNay.getMonth() + 1;
document.getElementById('o-nam').value = homNay.getFullYear();
inLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();