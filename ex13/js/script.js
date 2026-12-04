// Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

function anhChuSo(n) {
  // Tách hàng chục và hàng đơn vị để ánh xạ sang ảnh 00.gif … 09.gif
  return 'images/0' + n + '.gif';
}

function datAnh(id, chuSo) {
  document.getElementById(id).src = anhChuSo(chuSo);
}

function loiChaoTheoGio(gio) {
  if (gio < 12) {
    return 'Chào buổi sáng!';
  }
  if (gio < 18) {
    return 'Chào buổi chiều!';
  }
  return 'Chào buổi tối!';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  datAnh('gio-chuc', Math.floor(gio / 10));
  datAnh('gio-don-vi', gio % 10);
  datAnh('phut-chuc', Math.floor(phut / 10));
  datAnh('phut-don-vi', phut % 10);
  datAnh('giay-chuc', Math.floor(giay / 10));
  datAnh('giay-don-vi', giay % 10);

  document.getElementById('loi-chao').textContent = loiChaoTheoGio(gio);
}

capNhat();
setInterval(capNhat, 1000);