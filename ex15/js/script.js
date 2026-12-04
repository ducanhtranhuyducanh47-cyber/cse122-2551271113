// Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
// Tính giá trị biểu thức an toàn bằng tokenizer + thuật toán shunting-yard,
// tuyệt đối không dùng eval() với dữ liệu người dùng nhập.

let bieuThuc = '';
let vuaTinhXong = false;

const phanTuPhepTinh = document.getElementById('phep-tinh');
const phanTuKetQua = document.getElementById('ket-qua');

// ---------- Bộ tách token (tokenizer) ----------
function tachToken(chuoi) {
  // Đổi ký hiệu hiển thị sang ký hiệu toán học
  const nguon = chuoi.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  const tokens = [];
  let i = 0;

  while (i < nguon.length) {
    const c = nguon[i];

    if (c === ' ') {
      i++;
      continue;
    }

    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < nguon.length && /[0-9.]/.test(nguon[j])) {
        j++;
      }
      const chuoiSo = nguon.slice(i, j);
      if (!/^(\d+(\.\d*)?|\.\d+)$/.test(chuoiSo)) {
        throw new Error('Số không hợp lệ');
      }
      tokens.push({ loai: 'so', giaTri: parseFloat(chuoiSo) });
      i = j;
      continue;
    }

    if ('+-*/%()'.indexOf(c) !== -1) {
      const truoc = tokens[tokens.length - 1];
      // Dấu trừ đứng đầu biểu thức, sau phép tính hoặc sau "(" là dấu âm (unary)
      if (c === '-' && (!truoc || truoc.loai === 'phep' || truoc.giaTri === '(')) {
        tokens.push({ loai: 'phep', giaTri: 'neg' });
      } else if (c === '(' || c === ')') {
        tokens.push({ loai: 'ngoac', giaTri: c });
      } else {
        tokens.push({ loai: 'phep', giaTri: c });
      }
      i++;
      continue;
    }

    throw new Error('Ký tự không hợp lệ');
  }

  return tokens;
}

// ---------- Shunting-yard: chuyển sang ký pháp nghịch đảo Ba Lan ----------
const doUuTien = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, 'neg': 3 };

function chuyenRPN(tokens) {
  const hangXuat = [];
  const nganXepPhep = [];

  tokens.forEach(function (token) {
    if (token.loai === 'so') {
      hangXuat.push(token);
      return;
    }

    if (token.giaTri === '(') {
      nganXepPhep.push(token);
      return;
    }

    if (token.giaTri === ')') {
      while (nganXepPhep.length && nganXepPhep[nganXepPhep.length - 1].giaTri !== '(') {
        hangXuat.push(nganXepPhep.pop());
      }
      if (!nganXepPhep.length) {
        throw new Error('Ngoặc không khớp');
      }
      nganXepPhep.pop(); // bỏ dấu "("
      return;
    }

    // Phép tính: xét độ ưu tiên (neg kết hợp phải, còn lại kết hợp trái)
    while (nganXepPhep.length) {
      const dinh = nganXepPhep[nganXepPhep.length - 1];
      if (dinh.giaTri === '(') {
        break;
      }
      const hon = doUuTien[dinh.giaTri] > doUuTien[token.giaTri];
      const bang = doUuTien[dinh.giaTri] === doUuTien[token.giaTri] && token.giaTri !== 'neg';
      if (hon || bang) {
        hangXuat.push(nganXepPhep.pop());
      } else {
        break;
      }
    }
    nganXepPhep.push(token);
  });

  while (nganXepPhep.length) {
    const dinh = nganXepPhep.pop();
    if (dinh.giaTri === '(') {
      throw new Error('Ngoặc không khớp');
    }
    hangXuat.push(dinh);
  }

  return hangXuat;
}

// ---------- Tính giá trị RPN ----------
function tinhRPN(hangXuat) {
  const nganXep = [];

  hangXuat.forEach(function (token) {
    if (token.loai === 'so') {
      nganXep.push(token.giaTri);
      return;
    }

    if (token.giaTri === 'neg') {
      if (!nganXep.length) {
        throw new Error('Thiếu toán hạng');
      }
      nganXep.push(-nganXep.pop());
      return;
    }

    if (nganXep.length < 2) {
      throw new Error('Thiếu toán hạng');
    }
    const b = nganXep.pop();
    const a = nganXep.pop();
    let ketQua;

    switch (token.giaTri) {
      case '+': ketQua = a + b; break;
      case '-': ketQua = a - b; break;
      case '*': ketQua = a * b; break;
      case '/':
        if (b === 0) {
          throw new Error('Không thể chia cho 0');
        }
        ketQua = a / b;
        break;
      case '%':
        if (b === 0) {
          throw new Error('Không thể chia lấy dư cho 0');
        }
        ketQua = a % b;
        break;
      default:
        throw new Error('Phép tính không hỗ trợ');
    }
    nganXep.push(ketQua);
  });

  if (nganXep.length !== 1 || !isFinite(nganXep[0])) {
    throw new Error('Biểu thức không hợp lệ');
  }
  return nganXep[0];
}

function tinhBieuThuc(chuoi) {
  return tinhRPN(chuyenRPN(tachToken(chuoi)));
}

function dinhDangKetQua(giaTri) {
  // Làm tròn để loại bỏ sai số dấu phẩy động (0.1 + 0.2)
  return String(parseFloat(giaTri.toPrecision(12)));
}

// ---------- Cập nhật màn hình ----------
function capNhatManHinh() {
  phanTuPhepTinh.textContent = bieuThuc || '\u00A0';
}

function xemTruocKetQua() {
  if (!bieuThuc) {
    phanTuKetQua.textContent = '0';
    return;
  }
  try {
    phanTuKetQua.textContent = dinhDangKetQua(tinhBieuThuc(bieuThuc));
  } catch (loi) {
    // Biểu thức đang nhập dở: giữ nguyên kết quả cũ, không báo lỗi vội
  }
}

// ---------- Xử lý bấm nút ----------
const cacPhepTinh = ['+', '−', '×', '÷', '%'];

function kyTuCuoi() {
  return bieuThuc.charAt(bieuThuc.length - 1);
}

function demNgoac(kyTu) {
  let dem = 0;
  for (let i = 0; i < bieuThuc.length; i++) {
    if (bieuThuc[i] === kyTu) {
      dem++;
    }
  }
  return dem;
}

function laKyTuGiaTri(c) {
  return /[0-9.)%]/.test(c);
}

function themSo(chuSo) {
  if (vuaTinhXong) {
    bieuThuc = '';
    vuaTinhXong = false;
  }
  if (chuSo === '.') {
    // Không cho phép 2 dấu chấm trong cùng một số
    const phanSoCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
    if (phanSoCuoi.indexOf('.') !== -1) {
      return;
    }
    if (!phanSoCuoi) {
      bieuThuc += '0';
    }
  }
  // Sau ")" hoặc "%" thì thêm số phải có phép nhân ở giữa
  if (kyTuCuoi() === ')' || kyTuCuoi() === '%') {
    bieuThuc += '×';
  }
  bieuThuc += chuSo;
  capNhatManHinh();
  xemTruocKetQua();
}

function themPhepTinh(phepTinh) {
  if (vuaTinhXong) {
    const ketQuaCu = phanTuKetQua.textContent;
    bieuThuc = ketQuaCu === 'Lỗi' ? '' : ketQuaCu.replace(/-/g, '−');
    vuaTinhXong = false;
  }
  const cuoi = kyTuCuoi();
  if (!bieuThuc) {
    if (phepTinh === '−') {
      bieuThuc = '−'; // cho phép số âm mở đầu
    }
    capNhatManHinh();
    return;
  }
  if (cacPhepTinh.indexOf(cuoi) !== -1) {
    if (phepTinh === '−' && (cuoi === '×' || cuoi === '÷' || cuoi === '%')) {
      bieuThuc += phepTinh; // dấu âm sau × ÷ %
    } else {
      bieuThuc = bieuThuc.slice(0, -1) + phepTinh; // thay phép tính vừa nhập
    }
  } else if (cuoi === '(') {
    if (phepTinh === '−') {
      bieuThuc += phepTinh;
    }
  } else {
    bieuThuc += phepTinh;
  }
  capNhatManHinh();
  xemTruocKetQua();
}

function themNgoac() {
  if (vuaTinhXong) {
    bieuThuc = '';
    vuaTinhXong = false;
  }
  const cuoi = kyTuCuoi();
  const ngoacMoChuaDong = demNgoac('(') - demNgoac(')');

  if (ngoacMoChuaDong > 0 && laKyTuGiaTri(cuoi)) {
    bieuThuc += ')';
  } else {
    if (laKyTuGiaTri(cuoi)) {
      bieuThuc += '×('; // nhân ngầm: 2(3 + 4) = 2 × (3 + 4)
    } else {
      bieuThuc += '(';
    }
  }
  capNhatManHinh();
  xemTruocKetQua();
}

function xoaSach() {
  bieuThuc = '';
  vuaTinhXong = false;
  phanTuKetQua.textContent = '0';
  capNhatManHinh();
}

function tinhKetQua() {
  if (!bieuThuc) {
    return;
  }
  try {
    phanTuKetQua.textContent = dinhDangKetQua(tinhBieuThuc(bieuThuc));
  } catch (loi) {
    phanTuKetQua.textContent = 'Lỗi';
  }
  vuaTinhXong = true;
}

document.querySelector('.ban-phim').addEventListener('click', function (event) {
  const nut = event.target.closest('button');
  if (!nut) {
    return;
  }
  if (nut.hasAttribute('data-so')) {
    themSo(nut.getAttribute('data-so'));
  } else if (nut.hasAttribute('data-phep-tinh')) {
    themPhepTinh(nut.getAttribute('data-phep-tinh'));
  } else if (nut.hasAttribute('data-ngoac')) {
    themNgoac();
  } else if (nut.hasAttribute('data-xoa')) {
    xoaSach();
  } else if (nut.hasAttribute('data-tinh')) {
    tinhKetQua();
  }
});