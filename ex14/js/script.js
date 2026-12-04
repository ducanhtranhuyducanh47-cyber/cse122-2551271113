// Bài 14: Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
// Kết xuất lưới thẻ từ mảng dữ liệu đối tượng JavaScript.

const kyQuan = [
  {
    tieuDe: 'Vịnh Hạ Long',
    hinhAnh: 'images/1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    tieuDe: 'Hang Sơn Đoòng',
    hinhAnh: 'images/2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    tieuDe: 'Thác Bản Giốc',
    hinhAnh: 'images/3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    tieuDe: 'Fansipan',
    hinhAnh: 'images/4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    tieuDe: 'Đồng bằng sông Cửu Long',
    hinhAnh: 'images/5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    tieuDe: 'Động Phong Nha',
    hinhAnh: 'images/6-phong-nha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

function ketXuatLuoi() {
  const luoi = document.querySelector('.luoi-ky-quan');

  kyQuan.forEach(function (kyquan, chiSo) {
    const the = document.createElement('article');
    the.className = 'the';

    const anh = document.createElement('img');
    anh.src = kyquan.hinhAnh;
    anh.alt = kyquan.tieuDe;

    const tieuDe = document.createElement('h2');
    tieuDe.textContent = (chiSo + 1) + '. ' + kyquan.tieuDe;

    const moTa = document.createElement('p');
    moTa.textContent = kyquan.moTa;

    the.appendChild(anh);
    the.appendChild(tieuDe);
    the.appendChild(moTa);
    luoi.appendChild(the);
  });
}

ketXuatLuoi();