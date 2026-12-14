(function () {
  const canvas = document.getElementById('canvas');
  const viewports = Array.from(document.querySelectorAll('.frame-viewport'));
  const zoomLevel = document.getElementById('zoomLevel');
  const steps = [0.25, 0.3, 0.35, 0.45, 0.5, 0.6, 0.75, 1];
  let zoom = 0.35;
  let userZoomed = false;

  function fitZoom() {
    const avail = Math.max(260, canvas.clientWidth - 76);
    const fit = avail / 1440;
    let best = steps[0];
    for (const s of steps) { if (s <= fit + 0.001) best = s; }
    return best;
  }

  function applyZoom() {
    viewports.forEach(vp => {
      const iframe = vp.querySelector('iframe');
      if (!iframe) return;
      const isMobile = vp.classList.contains('mobile');
      const isCover = vp.classList.contains('cover');
      const nw = isMobile ? 390 : isCover ? 1440 : 1280;
      const nh = isMobile ? 844 : isCover ? 900 : 800;
      const scale = isMobile ? zoom * 1.3333 : zoom;
      vp.style.width = Math.round(nw * scale) + 'px';
      vp.style.height = Math.round(nh * scale) + 'px';
      iframe.style.width = nw + 'px';
      iframe.style.height = nh + 'px';
      iframe.style.transform = 'scale(' + scale + ')';
    });
    if (zoomLevel) zoomLevel.textContent = Math.round(zoom * 100) + '%';
  }

  function changeZoom(dir) {
    userZoomed = true;
    let idx = steps.findIndex(s => Math.abs(s - zoom) < 0.001);
    if (idx === -1) {
      idx = steps.findIndex(s => s > zoom);
      if (dir < 0) idx = Math.max(0, idx - 1);
      if (idx === -1) idx = steps.length - 1;
    } else {
      idx = Math.min(steps.length - 1, Math.max(0, idx + dir));
    }
    zoom = steps[idx];
    applyZoom();
  }

  document.getElementById('zoomIn')?.addEventListener('click', () => changeZoom(1));
  document.getElementById('zoomOut')?.addEventListener('click', () => changeZoom(-1));

  document.querySelectorAll('.page-item').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelectorAll('.page-item').forEach(p => p.classList.remove('on'));
      a.classList.add('on');
    });
  });

  // Click on the frame label to open full-size preview
  document.querySelectorAll('.frame-card').forEach(card => {
    const link = card.querySelector('.open');
    const vp = card.querySelector('.frame-viewport');
    if (!link || !vp) return;
    vp.addEventListener('click', () => window.open(link.getAttribute('href'), '_blank'));
    vp.style.cursor = 'pointer';
  });

  zoom = fitZoom();
  applyZoom();
  window.addEventListener('resize', () => {
    if (!userZoomed) { zoom = fitZoom(); applyZoom(); }
  });
  if (window.lucide) window.lucide.createIcons();
})();
