// Bài 22: Chuyển đổi giao diện Sáng / Tối bằng CSS Variables + JavaScript
var congGat = document.getElementById('cong-gat');
var trangThai = document.getElementById('trang-thai');

function capNhatTrangThai() {
  var dangToi = document.body.classList.contains('toi');
  congGat.setAttribute('aria-checked', dangToi ? 'true' : 'false');
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

congGat.addEventListener('click', function () {
  document.body.classList.toggle('toi');
  capNhatTrangThai();
});

capNhatTrangThai();