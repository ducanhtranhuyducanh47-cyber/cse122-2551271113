(function () {
  const canvas = document.getElementById('canvas');
  const frames = Array.from(document.querySelectorAll('.frame-viewport[data-w]'));
  const zoomLevel = document.getElementById('zoomLevel');
  const steps = [0.25, 0.3, 0.35, 0.45, 0.5, 0.6, 0.75, 1];
  let zoom = 0.5;
  let userZoomed = false;

  function fitZoom() {
    const avail = Math.max(260, canvas.clientWidth - 68);
    const fit = avail / 1440;
    let best = steps[0];
    for (const s of steps) {
      if (s <= fit + 0.001 && s <= 0.6) best = s;
    }
    return best;
  }

  function applyZoom() {
    frames.forEach(fp => {
      const w = Number(fp.dataset.w);
      const h = Number(fp.dataset.h);
      const isMobile = fp.classList.contains('mobile-v2');
      const scale = isMobile ? zoom * 1.3333 : zoom;
      fp.style.width = Math.round(w * scale) + 'px';
      fp.style.height = Math.round(h * scale) + 'px';
      const iframe = fp.querySelector('iframe');
      if (iframe) {
        iframe.style.transform = 'scale(' + scale + ')';
        iframe.style.pointerEvents = 'none';
      }
    });
    zoomLevel.textContent = Math.round(zoom * 100) + '%';
  }

  function setZoom(next) {
    zoom = Math.min(1, Math.max(0.25, next));
    userZoomed = true;
    applyZoom();
  }

  function step(dir) {
    const i = steps.indexOf(zoom);
    if (i === -1) {
      const near = steps.reduce((a, b) => Math.abs(b - zoom) < Math.abs(a - zoom) ? b : a, steps[0]);
      setZoom(steps[Math.min(steps.length - 1, Math.max(0, steps.indexOf(near) + dir))]);
      return;
    }
    setZoom(steps[Math.min(steps.length - 1, Math.max(0, i + dir))]);
  }

  document.getElementById('zoomIn').addEventListener('click', () => step(1));
  document.getElementById('zoomOut').addEventListener('click', () => step(-1));

  let raf = null;
  window.addEventListener('resize', () => {
    if (userZoomed) return;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { zoom = fitZoom(); applyZoom(); });
  });

  zoom = fitZoom();
  applyZoom();

  if (window.lucide) window.lucide.createIcons();
})();
