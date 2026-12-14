const NAV = {
  student: [
    { section: 'Học tập' },
    { id: 'dashboard', label: 'Tổng quan', icon: 'layout-dashboard', href: 'student-dashboard.html' },
    { id: 'lessons', label: 'Bài giảng', icon: 'book-open', href: '#' },
    { id: 'calendar', label: 'Lịch mùa vụ', icon: 'calendar-days', href: 'student-season-calendar.html' },
    { id: 'journal', label: 'Nhật ký canh tác', icon: 'notebook-pen', href: 'student-crop-journal.html' },
    { id: 'diagnose', label: 'Chẩn đoán sâu bệnh', icon: 'bug', href: 'student-pest-diagnose.html', badge: 'AI' },
    { section: 'Tra cứu' },
    { id: 'library', label: 'Thư viện cây trồng', icon: 'sprout', href: '#' },
    { id: 'assignments', label: 'Bài tập', icon: 'clipboard-check', href: '#' },
    { id: 'progress', label: 'Tiến độ & điểm', icon: 'chart-no-axes-column', href: '#' }
  ],
  teacher: [
    { section: 'Giảng dạy' },
    { id: 'dashboard', label: 'Tổng quan lớp', icon: 'layout-dashboard', href: 'teacher-dashboard.html' },
    { id: 'classes', label: 'Lớp học', icon: 'users', href: '#' },
    { id: 'lessons', label: 'Bài giảng', icon: 'book-open', href: '#' },
    { id: 'grading', label: 'Chấm bài', icon: 'clipboard-check', href: 'teacher-grading.html', badge: '24' },
    { section: 'Học liệu' },
    { id: 'crops', label: 'Thư viện cây trồng', icon: 'sprout', href: '#' },
    { id: 'pests', label: 'Thư viện sâu bệnh', icon: 'bug', href: '#' },
    { id: 'reports', label: 'Báo cáo', icon: 'chart-no-axes-column', href: '#' }
  ],
  admin: [
    { section: 'Quản trị' },
    { id: 'dashboard', label: 'Tổng quan', icon: 'layout-dashboard', href: 'admin-dashboard.html' },
    { id: 'users', label: 'Người dùng', icon: 'users', href: '#' },
    { id: 'pests', label: 'Duyệt sâu bệnh', icon: 'bug', href: 'admin-pest-management.html', badge: '4' },
    { id: 'topics', label: 'Đề tài BTL', icon: 'folder-kanban', href: '#' },
    { id: 'reports', label: 'Báo cáo', icon: 'chart-no-axes-column', href: '#' },
    { section: 'Hệ thống' },
    { id: 'settings', label: 'Cấu hình', icon: 'settings', href: '#' },
    { id: 'logs', label: 'Nhật ký hoạt động', icon: 'scroll-text', href: '#' }
  ]
};

const ROLE = {
  student: { name: 'Trần Huy Đức An', role: 'Sinh viên · CSE122', initials: 'ĐA', color: '#2f6b4c' },
  teacher: { name: 'TS. Nguyễn Thị Mai', role: 'Giảng viên · CSE122', initials: 'TM', color: '#8a5a36' },
  admin: { name: 'Quản trị viên', role: 'Admin · AgriAcademy', initials: 'QT', color: '#4d7fae' }
};

function icon(name, cls = 'i') {
  return `<i data-lucide="${name}" class="${cls}"></i>`;
}

function brand(size = '') {
  return `
    <div class="brand ${size}">
      <div class="brand-mark">${icon('sprout', '')}</div>
      <div>
        <div class="brand-name">AgriAcademy</div>
        <div class="brand-sub">Nông nghiệp trực quan</div>
      </div>
    </div>`;
}

function sidebar(role, active) {
  const items = NAV[role] || NAV.student;
  const user = ROLE[role] || ROLE.student;
  return `
    <aside class="sidebar">
      ${brand()}
      <nav class="nav">
        ${items.map(item => item.section
          ? `<div class="nav-label">${item.section}</div>`
          : `<a href="${item.href}" class="${item.id === active ? 'active' : ''}">
               ${icon(item.icon)}
               <span>${item.label}</span>
               ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
             </a>`
        ).join('')}
      </nav>
      <div class="sidebar-foot">
        <div class="side-card">
          <div class="t">Mẹo học tập</div>
          <div class="s">Ghi nhật ký canh tác mỗi ngày để không bỏ lỡ giai đoạn quan trọng.</div>
        </div>
        <div class="side-user">
          <div class="avatar" style="background:${user.color}">${user.initials}</div>
          <div>
            <div class="name">${user.name}</div>
            <div class="role">${user.role}</div>
          </div>
        </div>
      </div>
    </aside>`;
}

function topbar(role, title) {
  const user = ROLE[role] || ROLE.student;
  return `
    <header class="topbar">
      <div class="search">
        ${icon('search')}
        <span>Tìm bài giảng, cây trồng, sâu bệnh…</span>
        <kbd>⌘ K</kbd>
      </div>
      <div class="top-actions">
        <button class="btn sm soft">${icon('plus')} Tạo mới</button>
        <div class="top-divider"></div>
        <button class="icon-btn" aria-label="Thông báo">${icon('bell')}<span class="dot"></span></button>
        <button class="icon-btn" aria-label="Trợ giúp">${icon('circle-help')}</button>
        <div class="avatar" style="background:${user.color}">${user.initials}</div>
      </div>
    </header>`;
}

function publicHeader() {
  return `
    <header class="pub-head">
      <a class="pub-brand" href="visitor-overview.html">
        <div class="brand-mark">${icon('sprout', '')}</div>
        <div class="name">Agri<span>Academy</span></div>
      </a>
      <nav class="pub-nav">
        <a href="visitor-overview.html">Khóa học</a>
        <a href="visitor-crop-library.html">Thư viện cây trồng</a>
        <a href="#">Lịch mùa vụ</a>
        <a href="#">Về chúng tôi</a>
      </nav>
      <div class="pub-actions">
        <button class="btn">Đăng nhập</button>
        <button class="btn primary">Bắt đầu học ${icon('arrow-right')}</button>
      </div>
    </header>`;
}

function renderShell() {
  const body = document.body;
  const layout = body.dataset.layout || 'app';
  const role = body.dataset.role || 'student';
  const active = body.dataset.active || 'dashboard';
  const contentEl = document.getElementById('screen-content');
  if (!contentEl) return;
  const content = contentEl.innerHTML;
  contentEl.remove();

  let html = '';
  if (layout === 'public') {
    html = `<div class="public">${publicHeader()}<main>${content}</main></div>`;
  } else if (layout === 'bare') {
    html = content;
  } else {
    html = `<div class="app">${sidebar(role, active)}<div class="main">${topbar(role)}<main class="content">${content}</main></div></div>`;
  }
  body.insertAdjacentHTML('afterbegin', html);
  if (window.lucide) window.lucide.createIcons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderShell);
} else {
  renderShell();
}
