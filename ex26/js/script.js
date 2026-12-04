// Bài 26: Kiểm tra hợp lệ form đăng ký CLB Lập trình Web
var form = document.getElementById('form-dang-ky');
var noiDungThe = document.getElementById('noi-dung-the');

function xoaThongBao() {
  var cu = noiDungThe.querySelector('.alert');
  if (cu) {
    cu.remove();
  }
}

function hienThongBao(loai, tieuDe, cacDong) {
  xoaThongBao();

  var alert = document.createElement('div');
  alert.className = 'alert ' + loai;
  alert.setAttribute('role', 'alert');

  var strong = document.createElement('strong');
  strong.textContent = tieuDe;
  alert.appendChild(strong);

  if (cacDong.length === 1) {
    alert.appendChild(document.createTextNode(' ' + cacDong[0]));
  } else {
    var ul = document.createElement('ul');
    ul.className = 'mb-0 mt-2';
    cacDong.forEach(function (dong) {
      var li = document.createElement('li');
      li.textContent = dong;
      ul.appendChild(li);
    });
    alert.appendChild(ul);
  }

  // Chèn thông báo phía trên biểu mẫu, bên trong card-body
  noiDungThe.insertBefore(alert, form);
}

form.addEventListener('submit', function (suKien) {
  suKien.preventDefault();

  var hoTen = document.getElementById('ho-ten').value.trim();
  var maSv = document.getElementById('ma-sv').value.trim();
  var email = document.getElementById('email').value.trim();
  var lop = document.getElementById('lop').value;
  var camKet = document.getElementById('cam-ket').checked;
  var kyNangDaChon = form.querySelector('input[name="ky-nang"]:checked');
  var kyNang = kyNangDaChon ? kyNangDaChon.value : '';

  var loi = [];
  if (hoTen === '') {
    loi.push('Vui lòng nhập Họ và tên.');
  }
  if (maSv === '') {
    loi.push('Vui lòng nhập Mã sinh viên.');
  }
  if (email === '') {
    loi.push('Vui lòng nhập Email.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    loi.push('Email không đúng định dạng (ví dụ: sv@tlu.edu.vn).');
  }
  if (!camKet) {
    loi.push('Bạn phải tích chọn cam kết tham gia đầy đủ các buổi sinh hoạt CLB.');
  }

  if (loi.length > 0) {
    hienThongBao('alert-danger', 'Đăng ký chưa hợp lệ:', loi);
    return;
  }

  hienThongBao('alert-success', 'Đăng ký thành công!', [
    'Họ và tên: ' + hoTen,
    'Mã sinh viên: ' + maSv,
    'Lớp: ' + lop,
    'Kỹ năng yêu thích: ' + kyNang
  ]);
});

form.addEventListener('reset', function () {
  xoaThongBao();
});