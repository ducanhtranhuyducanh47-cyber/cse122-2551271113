// Bài 17: Kiểm tra dữ liệu biểu mẫu đăng ký tài khoản (Form Validation)
"use strict";

var form = document.getElementById("form-dk");
var hoTen = document.getElementById("ho-ten");
var email = document.getElementById("email");
var matKhau = document.getElementById("mat-khau");
var xacNhan = document.getElementById("xac-nhan");
var thanhCong = document.getElementById("thanh-cong");

// Biểu thức chính quy: phải có @ và tên miền phía sau (ví dụ an.nv@tlu.edu.vn)
var mauEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

// Đặt trạng thái cho một ô nhập: hợp lệ (ok) hoặc lỗi (loi) kèm lý do cụ thể
function datTrangThai(o, hopLe, lyDo) {
  var tb = document.getElementById("tb-" + o.id);
  o.classList.remove("ok", "loi");
  tb.classList.remove("ok", "loi");
  if (hopLe) {
    o.classList.add("ok");
    tb.classList.add("ok");
    tb.textContent = "✓ Hợp lệ";
  } else {
    o.classList.add("loi");
    tb.classList.add("loi");
    tb.textContent = "✗ " + lyDo;
  }
  return hopLe;
}

function kiemTraHoTen() {
  var giaTri = hoTen.value.trim();
  if (giaTri === "") {
    return datTrangThai(hoTen, false, "Họ và tên không được để trống.");
  }
  if (giaTri.length < 2) {
    return datTrangThai(hoTen, false, "Họ và tên phải có tối thiểu 2 ký tự.");
  }
  return datTrangThai(hoTen, true);
}

function kiemTraEmail() {
  var giaTri = email.value.trim();
  if (giaTri === "") {
    return datTrangThai(email, false, "Email không được để trống.");
  }
  if (!mauEmail.test(giaTri)) {
    return datTrangThai(email, false, "Email không đúng định dạng, phải có @ và tên miền (ví dụ an.nv@tlu.edu.vn).");
  }
  return datTrangThai(email, true);
}

function kiemTraMatKhau() {
  if (matKhau.value === "") {
    return datTrangThai(matKhau, false, "Mật khẩu không được để trống.");
  }
  if (matKhau.value.length < 6) {
    return datTrangThai(matKhau, false, "Mật khẩu phải có ít nhất 6 ký tự.");
  }
  return datTrangThai(matKhau, true);
}

function kiemTraXacNhan() {
  if (xacNhan.value === "") {
    return datTrangThai(xacNhan, false, "Vui lòng nhập lại mật khẩu để xác nhận.");
  }
  if (xacNhan.value !== matKhau.value) {
    return datTrangThai(xacNhan, false, "Mật khẩu xác nhận không khớp với mật khẩu ở trên.");
  }
  return datTrangThai(xacNhan, true);
}

function kiemTraTatCa() {
  var a = kiemTraHoTen();
  var b = kiemTraEmail();
  var c = kiemTraMatKhau();
  var d = kiemTraXacNhan();
  return a && b && c && d;
}

// Kiểm tra ngay khi người dùng gõ sửa (input event)
hoTen.addEventListener("input", function () {
  thanhCong.hidden = true;
  kiemTraHoTen();
});

email.addEventListener("input", function () {
  thanhCong.hidden = true;
  kiemTraEmail();
});

matKhau.addEventListener("input", function () {
  thanhCong.hidden = true;
  kiemTraMatKhau();
  if (xacNhan.value !== "") {
    kiemTraXacNhan();
  }
});

xacNhan.addEventListener("input", function () {
  thanhCong.hidden = true;
  kiemTraXacNhan();
});

// Kiểm tra khi bấm nút Đăng ký
form.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  if (kiemTraTatCa()) {
    thanhCong.hidden = false;
  } else {
    thanhCong.hidden = true;
  }
});